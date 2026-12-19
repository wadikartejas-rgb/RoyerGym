import express, { Request, Response } from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import cron from 'node-cron';
import * as XLSX from 'xlsx';
import { PrismaClient } from '@prisma/client';

dotenv.config();

const app = express();
const prisma = new PrismaClient();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// १. सर्व्हर हेल्थ चेक (RoyerGym API चालू आहे का तपासण्यासाठी)
app.get('/', (req: Request, res: Response) => {
  res.json({
    brand: 'RoyerGym API',
    status: 'Running Smoothly 🚀',
    timestamp: new Date()
  });
});

// २. Live Crowd Meter API (जिममध्ये सध्या किती गर्दी आहे?)
app.get('/api/crowd/live', async (req: Request, res: Response) => {
  try {
    const ninetyMinsAgo = new Date(Date.now() - 90 * 60 * 1000);
    // गेल्या ९० मिनिटांत जिममध्ये आलेले मेंबर्स मोजणे
    const activeCount = await (prisma as any).attendance.count({
      where: {
        checkInTime: { gte: ninetyMinsAgo }
      }
    });

    let crowdStatus = 'LOW (येण्यासाठी उत्तम वेळ 🟢)';
    if (activeCount > 20 && activeCount <= 40) crowdStatus = 'MODERATE (मध्यम गर्दी 🟡)';
    if (activeCount > 40) crowdStatus = 'HIGH (जास्त गर्दी 🔴)';

    res.json({
      liveMembersCount: activeCount,
      status: crowdStatus,
      updatedAt: new Date()
    });
  } catch (error) {
    res.status(500).json({ error: 'Crowd meter fetch failed', details: error });
  }
});

// ३. Biometric Machine Punch-In Webhook (गेट लॉक कंट्रोल + हजेरी अपडेट)
app.post('/api/biometric/punch', async (req: Request, res: Response) => {
  const { biometricId } = req.body;

  if (!biometricId) {
    return res.status(400).json({ openGate: false, message: 'Biometric ID missing' });
  }

  try {
    const member = await (prisma as any).user.findUnique({
      where: { biometricId }
    });

    if (!member) {
      return res.status(404).json({ openGate: false, message: 'Member not found!' });
    }

    const now = new Date();
    const isPlanValid = member.planEndDate && new Date(member.planEndDate) >= now;
    const isGraceValid = member.graceAccessUntil && new Date(member.graceAccessUntil) >= now;

    // प्लॅन वैध असेल किंवा मालकाने Temporary Grace Access दिला असेल तरच गेट उघडा
    if (isPlanValid || isGraceValid) {
      await (prisma as any).attendance.create({
        data: {
          userId: member.id,
          source: 'BIOMETRIC'
        }
      });

      return res.json({
        openGate: true,
        memberName: member.fullName,
        accessType: isPlanValid ? 'ACTIVE_PLAN' : 'TEMPORARY_GRACE_ACCESS',
        message: `Welcome ${member.fullName}! Gate Unlocked 💪`
      });
    } else {
      return res.status(403).json({
        openGate: false,
        memberName: member.fullName,
        message: 'Membership Expired! Please renew or contact Admin.'
      });
    }
  } catch (error) {
    res.status(500).json({ openGate: false, error: 'Biometric sync error' });
  }
});

// ४. Admin Feature: Grant Temporary Grace Access (आर्थिक अडचणीत मुदत वाढवून देणे)
app.post('/api/admin/grant-grace', async (req: Request, res: Response) => {
  const { memberId, extraDays, reason } = req.body;

  try {
    const graceUntil = new Date();
    graceUntil.setDate(graceUntil.getDate() + Number(extraDays || 5));

    const updatedMember = await (prisma as any).user.update({
      where: { id: memberId },
      data: {
        graceAccessUntil: graceUntil,
        status: 'GRACE_PERIOD'
      }
    });

    res.json({
      success: true,
      message: `${updatedMember.fullName} यांना ${extraDays} दिवसांचा Temporary Access दिला आहे.`,
      graceAccessUntil: graceUntil
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to grant grace access' });
  }
});

// ५. Admin Feature: One-Click Excel Report Download (.xlsx)
app.get('/api/admin/export-excel', async (req: Request, res: Response) => {
  try {
    const members = await (prisma as any).user.findMany({
      select: {
        fullName: true,
        phone: true,
        status: true,
        planEndDate: true,
        graceAccessUntil: true,
        createdAt: true
      }
    });

    const worksheet = XLSX.utils.json_to_sheet(members);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, 'RoyerGym_Members');

    const buffer = XLSX.write(workbook, { type: 'buffer', bookType: 'xlsx' });

    res.setHeader('Content-Disposition', 'attachment; filename="RoyerGym_Report.xlsx"');
    res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
    res.send(buffer);
  } catch (error) {
    res.status(500).json({ error: 'Excel export failed' });
  }
});

// ६. Daily Automation (Cron Job): दररोज सकाळी ८ वाजता रिमाइंडर आणि मोटिव्हेशन चेक
cron.schedule('0 8 * * *', async () => {
  console.log('⏰ Running RoyerGym Daily Automation (Renewal Reminders & Workout Motivation)...');
  // येथे WhatsApp API / Push Notification जोडले जाईल
});
// ७. नवीन मेंबर ॲड करणे आणि पॅकेज सेट करणे (Admin Dashboard साठी)
app.post('/api/admin/add-member', async (req: Request, res: Response) => {
  const { fullName, phone, biometricId, durationDays, amountPaid, paymentMode, preferredSlot } = req.body;

  try {
    const startDate = new Date();
    const endDate = new Date();
    endDate.setDate(startDate.getDate() + Number(durationDays || 30));

    const newMember = await (prisma as any).user.create({
      data: {
        fullName,
        phone,
        biometricId: biometricId || `BIO-${Math.floor(1000 + Math.random() * 9000)}`,
        role: 'MEMBER',
        status: 'ACTIVE',
        preferredSlot: preferredSlot || 'MORNING',
        planStartDate: startDate,
        planEndDate: endDate,
      },
    });

    res.json({ success: true, member: newMember, message: `${fullName} यांची नोंदणी यशस्वी झाली!` });
  } catch (error) {
    res.status(500).json({ success: false, error: 'मेंबर ॲड करताना एरर आला (हा नंबर आधीच असू शकतो).' });
  }
});

// ८. सर्व मेंबर्सची यादी मिळवणे
app.get('/api/admin/members', async (req: Request, res: Response) => {
  try {
    const members = await (prisma as any).user.findMany({
      orderBy: { createdAt: 'desc' },
    });
    res.json(members);
  } catch (error) {
    res.status(500).json({ error: 'Members fetch failed' });
  }
});
// ७. नवीन मेंबर ॲड करणे
app.post('/api/admin/add-member', async (req: Request, res: Response) => {
  const { fullName, phone, biometricId, durationDays, preferredSlot } = req.body;
  try {
    const startDate = new Date();
    const endDate = new Date();
    endDate.setDate(startDate.getDate() + Number(durationDays || 30));

    const newMember = await (prisma as any).user.create({
      data: {
        fullName,
        phone,
        biometricId: biometricId || `BIO-${Math.floor(1000 + Math.random() * 9000)}`,
        role: 'MEMBER',
        status: 'ACTIVE',
        preferredSlot: preferredSlot || 'MORNING',
        planStartDate: startDate,
        planEndDate: endDate,
      },
    });
    res.json({ success: true, member: newMember, message: `${fullName} यांची नोंदणी यशस्वी झाली!` });
  } catch (error: any) {
    console.error("Add Member Error:", error);
    res.status(500).json({ success: false, error: error.message || 'Database error' });
  }
});

// ८. सर्व मेंबर्सची यादी मिळवणे
app.get('/api/admin/members', async (req: Request, res: Response) => {
  try {
    const members = await (prisma as any).user.findMany({
      orderBy: { createdAt: 'desc' },
    });
    res.json(members);
  } catch (error) {
    res.status(500).json([]);
  }
});
app.listen(PORT, () => {
  console.log(`🔥 RoyerGym Backend Server running on http://localhost:${PORT}`);
});
