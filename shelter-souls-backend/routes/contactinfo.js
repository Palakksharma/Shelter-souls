// import express from 'express';
// import RealShelters from '../models/RealShelters.js';

//  // Adjust model name and path

// const router = express.Router();

// router.get('/contactinfo', async (req, res) => {
//   try {
//     // Find one document and return only contactPhone and contactEmail
//     const contact = await RealShelters.findOne({}, { contactPhone: 1, contactEmail: 1, _id: 0 });
//     if (!contact) {
//       return res.status(404).json({ message: "Contact info not found" });
//     }
//     res.json(contact);
//   } catch (error) {
//     console.error("Error fetching contact info:", error);
//     res.status(500).json({ message: "Server error" });
//   }
// });

// export default router;
import express from 'express';

const router = express.Router();

router.get('/contactinfo', (req, res) => {
  const contacts = [
    {
      name: "The Hope Foundation",
      contactPhone: "+91 172 2601555",
      contactEmail: "contact@hopefoundation.in"
    },
    {
      name: "United Sikhs Relief Shelter",
      contactPhone: "+91 99990 53503",
      contactEmail: "contact@unitedsikhs.org"
    }
  ];
  res.json(contacts);
});

export default router;
