import express from 'express';
import RationCard from '../models/RationCard.js';
import FamilyMember from '../models/FamilyMember.js';
import { protect, authorize } from '../middleware/authMiddleware.js';

const router = express.Router();

// Get Ration Card Details for Logged In User
router.get('/my-card', protect, async (req, res) => {
  try {
    let card = await RationCard.findOne({ ownerId: req.user._id });
    if (!card) {
      card = await RationCard.create({
        cardNumber: req.user.rationCardNo || 'KL-PDS-2026-8812',
        cardCategory: 'PHH',
        headOfFamily: req.user.name,
        ownerId: req.user._id,
        monthlyQuotas: {
          rice: { totalKg: 25, pricePerKg: 0, claimedKg: 10 },
          wheat: { totalKg: 10, pricePerKg: 2, claimedKg: 5 },
          sugar: { totalKg: 2, pricePerKg: 13.5, claimedKg: 0 },
          kerosene: { totalLiters: 4, pricePerLiter: 25, claimedLiters: 0 },
          atta: { totalKg: 5, pricePerKg: 15, claimedKg: 2 }
        }
      });
    }

    const familyMembers = await FamilyMember.find({ rationCardId: card._id });

    res.json({
      success: true,
      card,
      familyMembers
    });
  } catch (error) {
    res.status(500).json({ message: error.message, success: false });
  }
});

// Verify Ration Card by QR Code / Number
router.get('/verify/:cardNumber', protect, async (req, res) => {
  try {
    const card = await RationCard.findOne({ cardNumber: req.params.cardNumber });
    if (!card) {
      return res.status(404).json({ message: 'Ration card not found in Civil Supplies Database', success: false, isValid: false });
    }
    const familyMembers = await FamilyMember.find({ rationCardId: card._id });
    res.json({
      success: true,
      isValid: card.isActive,
      card,
      familyMembers,
      verifiedAt: new Date()
    });
  } catch (error) {
    res.status(500).json({ message: error.message, success: false });
  }
});

// Family Member CRUD - Add Member
router.post('/family/add', protect, async (req, res) => {
  try {
    const { cardId, name, age, gender, relationship, aadhaarNumber } = req.body;
    const member = await FamilyMember.create({
      rationCardId: cardId,
      name,
      age,
      gender,
      relationship,
      aadhaarNumber
    });

    await RationCard.findByIdAndUpdate(cardId, { $inc: { familyMembersCount: 1 } });

    res.status(201).json({ success: true, message: 'Family member added to card', member });
  } catch (error) {
    res.status(500).json({ message: error.message, success: false });
  }
});

// Family Member CRUD - Delete Member
router.delete('/family/:id', protect, async (req, res) => {
  try {
    const member = await FamilyMember.findById(req.params.id);
    if (!member) {
      return res.status(404).json({ message: 'Member not found', success: false });
    }
    await FamilyMember.findByIdAndDelete(req.params.id);
    await RationCard.findByIdAndUpdate(member.rationCardId, { $inc: { familyMembersCount: -1 } });

    res.json({ success: true, message: 'Family member removed successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message, success: false });
  }
});

export default router;
