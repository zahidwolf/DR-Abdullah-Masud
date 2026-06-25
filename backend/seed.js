require('dotenv').config();
const mongoose = require('mongoose');
const Review = require('./src/models/Review');
const BlogPost = require('./src/models/BlogPost');

// Chamber visiting hours: Saturday – Thursday, 5:00 PM – 10:00 PM. Closed Friday.

const seedData = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB for seeding...');

    await Review.deleteMany({});
    await BlogPost.deleteMany({});

    const reviews = await Review.insertMany([
      {
        patientName: 'Patient from Mirpur',
        rating: 5,
        comment:
          'Dr. Masud performed my jaw surgery with incredible precision. My recovery was smooth and the results exceeded my expectations.',
        isApproved: true,
        createdAt: new Date('2024-11-15'),
      },
      {
        patientName: 'Patient from Dhanmondi',
        rating: 5,
        comment:
          'I had oral cancer surgery and Dr. Masud gave me a new lease on life. Highly professional and caring doctor.',
        isApproved: true,
        createdAt: new Date('2024-12-02'),
      },
      {
        patientName: 'Patient from Uttara',
        rating: 5,
        comment:
          'My dental implant procedure was painless and the result looks completely natural. Very satisfied.',
        isApproved: true,
        createdAt: new Date('2025-01-05'),
      },
      {
        patientName: 'Patient from Chittagong',
        rating: 5,
        comment:
          'Travelled from Chittagong for TMJ surgery. Absolutely worth it. Dr. Masud is the best in Bangladesh.',
        isApproved: true,
        createdAt: new Date('2025-01-12'),
      },
      {
        patientName: 'Patient from Sylhet',
        rating: 4,
        comment:
          'Cleft palate surgery for my son was a success. We are forever grateful to Dr. Masud and his team.',
        isApproved: true,
        createdAt: new Date('2025-01-20'),
      },
    ]);

    const blogPosts = await BlogPost.insertMany([
      {
        title: 'Why Regular Dental Checkups Are Essential',
        slug: 'why-regular-dental-checkups-are-essential',
        excerpt:
          'Regular dental checkups are crucial for maintaining oral health and preventing serious dental problems before they develop.',
        content: `
          <h2>The Importance of Regular Dental Visits</h2>
          <p>Many people only visit the dentist when they experience pain or discomfort. However, regular dental checkups — ideally every six months — are essential for maintaining optimal oral health.</p>
          <h3>Early Detection of Problems</h3>
          <p>During a routine checkup, your dentist can identify early signs of cavities, gum disease, and even oral cancer. Early detection means simpler, less invasive, and more affordable treatment.</p>
          <h3>Professional Cleaning</h3>
          <p>Even with diligent brushing and flossing, plaque and tartar can build up in hard-to-reach areas. Professional cleaning removes these deposits and helps prevent gum disease.</p>
          <h3>Personalized Advice</h3>
          <p>Your dentist can provide tailored advice on brushing techniques, diet, and oral hygiene products based on your specific needs.</p>
          <p>Don't wait for pain to visit your dentist. Schedule your regular checkup today and invest in your long-term oral health.</p>
        `,
        thumbnail: 'https://images.unsplash.com/photo-1606811841689-23e4f8c0c0e8?w=800&q=80',
        author: 'Dr. Abdullah Al Masud',
        publishedAt: new Date('2025-01-05'),
        isPublished: true,
      },
      {
        title: 'Understanding Oral Cancer: Early Signs to Watch',
        slug: 'understanding-oral-cancer-early-signs',
        excerpt:
          'Oral cancer affects thousands each year. Learn the early warning signs and why early detection saves lives.',
        content: `
          <h2>What is Oral Cancer?</h2>
          <p>Oral cancer refers to cancers that develop in any part of the mouth, including the lips, tongue, cheeks, floor of the mouth, hard and soft palate, sinuses, and throat.</p>
          <h3>Early Warning Signs</h3>
          <ul>
            <li>Persistent mouth sores that don't heal within two weeks</li>
            <li>Red or white patches inside the mouth</li>
            <li>Unexplained bleeding in the mouth</li>
            <li>Difficulty swallowing or chewing</li>
            <li>A lump or thickening in the cheek</li>
            <li>Numbness in the mouth or lips</li>
            <li>Hoarseness or chronic sore throat</li>
          </ul>
          <h3>Risk Factors</h3>
          <p>Tobacco use (smoking and smokeless), excessive alcohol consumption, HPV infection, and excessive sun exposure to the lips are major risk factors.</p>
          <h3>When to See a Specialist</h3>
          <p>If you notice any of these symptoms persisting for more than two weeks, consult an oral and maxillofacial surgeon immediately. Early diagnosis significantly improves treatment outcomes.</p>
        `,
        thumbnail: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&q=80',
        author: 'Dr. Abdullah Al Masud',
        publishedAt: new Date('2025-01-12'),
        isPublished: true,
      },
      {
        title: 'What is Orthognathic Surgery and Who Needs It?',
        slug: 'what-is-orthognathic-surgery',
        excerpt:
          'Orthognathic surgery corrects jaw misalignment to improve bite, breathing, and facial balance. Learn who benefits and what to expect.',
        content: `
          <h2>Understanding Orthognathic Surgery</h2>
          <p>Orthognathic surgery — commonly known as corrective jaw surgery — is a specialized procedure performed by oral and maxillofacial surgeons to reposition the upper jaw, lower jaw, or both. Unlike routine dental treatments, orthognathic surgery addresses structural problems of the jaw bones that cannot be corrected with orthodontics alone. The goal is to restore proper bite function, improve facial symmetry, and resolve issues such as difficulty chewing, chronic jaw pain, sleep apnea related to jaw position, and significant facial imbalance.</p>

          <h3>Who Needs Orthognathic Surgery?</h3>
          <p>Patients who may benefit from orthognathic surgery include those with an underbite or overbite that braces cannot fully correct, open bite where front teeth do not meet, facial asymmetry caused by uneven jaw growth, temporomandibular joint (TMJ) disorders linked to skeletal misalignment, and obstructive sleep apnea associated with a recessed lower jaw. A thorough evaluation including clinical examination, dental models, X-rays, and 3D imaging helps determine whether surgery is the right option.</p>

          <h3>The Procedure</h3>
          <p>Orthognathic surgery is typically performed under general anesthesia in a hospital setting. The surgeon makes precise cuts in the jaw bones (osteotomies) and moves them into the correct position, securing them with small plates and screws. In most cases, patients wear braces before and after surgery to fine-tune tooth alignment. The procedure usually takes two to four hours depending on complexity.</p>

          <h3>Recovery and Results</h3>
          <p>Recovery varies by patient, but most return to normal activities within two to three weeks. Initial swelling subsides over six to eight weeks, with final results becoming fully apparent after several months. Diet progresses from liquids to soft foods and eventually normal eating. Physical therapy and follow-up visits ensure optimal healing. The long-term benefits include improved chewing and speech, reduced jaw pain, better facial aesthetics, and enhanced quality of life.</p>

          <h3>Expert Training Under Prof. J.P. Reyneke</h3>
          <p>Dr. Abdullah Al Masud received advanced training in orthognathic surgery under Professor J.P. Reyneke in South Africa — the renowned author of <em>Essentials of Orthognathic Surgery</em>, the definitive textbook in the field. This international training ensures that patients receive care based on globally recognized surgical standards and techniques. If you are experiencing jaw-related functional or aesthetic concerns, schedule a consultation to discuss whether orthognathic surgery is right for you.</p>
        `,
        thumbnail: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=800&q=80',
        author: 'Dr. Abdullah Al Masud',
        publishedAt: new Date('2025-01-20'),
        isPublished: true,
      },
    ]);

    console.log(`Seeded ${reviews.length} reviews and ${blogPosts.length} blog posts.`);
    process.exit(0);
  } catch (error) {
    console.error('Seed error:', error);
    process.exit(1);
  }
};

seedData();
