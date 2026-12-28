// ==============================================================================
// THE VEDIC SCHOOL — FAQ CONTENT (SINGLE SOURCE OF TRUTH)
// ==============================================================================
// Used for:
// 1. Visible HTML accordion rendering on pillar pages (/vedic-maths, /curriculum-aligned)
// 2. Future page-specific FAQPage JSON-LD schema generation
//
// NOTE: The homepage does NOT contain an FAQ section and must not receive FAQs.
// ==============================================================================

export interface FAQItem {
  question: string;
  answer: string;
}

/**
 * 5 Pillar FAQs for Vedic Maths Classes (/vedic-maths)
 */
export const VEDIC_MATHS_FAQS: FAQItem[] = [
  {
    question: 'Who is Vedic Maths for?',
    answer:
      'Children aged 9 to 15, at different starting points. Whether your child is still building their number foundations, understands the basics but calculates slowly, or already enjoys Maths and wants more challenge, we start with where their thinking is today.',
  },
  {
    question: 'Where does my child start?',
    answer:
      "At the level that's right for them. Some children begin by strengthening foundations. Others are ready to build fluency or move into more advanced work. The starting point is based on how your child currently thinks with numbers, not simply their age or grade.",
  },
  {
    question: 'Does my child need to be good at Maths to start?',
    answer:
      "No. Your child doesn't need to be naturally quick at Maths or already confident with numbers. The important thing is starting from what they understand today and building from there.",
  },
  {
    question: 'Is Vedic Maths just a collection of shortcuts?',
    answer:
      'No. We teach techniques as tools for working with numbers more efficiently, but they are built on understanding rather than replacing it. Each method is explained before it is practised.',
  },
  {
    question: 'Will Vedic Maths replace school Maths?',
    answer:
      'No. Vedic Maths builds calculation fluency and confidence. It complements, rather than replaces, the maths your child learns at school. If they need direct help with their CBSE, ICSE, IB or other school syllabus, we also offer curriculum-aligned classes.',
  },
];

/**
 * 5 Pillar FAQs for Curriculum-Aligned Maths (/curriculum-aligned)
 */
export const CURRICULUM_ALIGNED_FAQS: FAQItem[] = [
  {
    question: 'Who are these classes for?',
    answer:
      'For children who understand some Maths but struggle to apply it, have gaps in earlier concepts, find it difficult to keep up with schoolwork, need more individual attention, or want stronger preparation for tests and exams.',
  },
  {
    question: 'Where does my child start?',
    answer:
      'We start with where your child is. We look at their current schoolwork and identify whether a gap in an earlier concept is making the current topic difficult. If it is, we work on that foundation before moving forward. The starting point is their level, not simply their grade.',
  },
  {
    question: "Does my child's class follow their school textbook and syllabus?",
    answer:
      'Yes. Classes are built around what your child is learning at school, using their current topics and textbook where relevant. The exact content depends on their school and board.',
  },
  {
    question: 'Which boards do you support?',
    answer:
      "We work with students following CBSE, ICSE, IB and other curricula. The exact topics covered depend on the child's school curriculum and learning needs.",
  },
  {
    question: 'Is this a replacement for school Maths?',
    answer:
      'No. These classes complement school by giving your child focused teaching, practice and individual support around the Maths they are already learning.',
  },
];

/**
 * FAQs for Vedic Maths teacher training (/teacher-training)
 */
export const TEACHER_TRAINING_FAQS: FAQItem[] = [
  {
    question: 'Do I need teaching experience?',
    answer:
      "No. If you're strong in Maths and good at explaining ideas to children, we'll train you in how we teach. Teachers and tutors are welcome to apply too.",
  },
  {
    question: 'Do I need to know Vedic Maths already?',
    answer:
      'No. The training covers the Vedic Maths methods and the reasoning behind each one, so you can explain to a child why a method works, not just how to use it.',
  },
  {
    question: 'How much does the training cost?',
    answer:
      'The training is paid. We share the fee and the schedule on the selection call, once we both know the programme suits you.',
  },
  {
    question: 'Is the training online?',
    answer: "Yes. It's live online with Meenakshi Koul, so you can join from anywhere.",
  },
  {
    question: 'What happens after the training?',
    answer:
      "You teach The Vedic School's live online Vedic Maths classes for children aged 9 to 15, using the same method every class follows, and we pay you for the classes you teach.",
  },
];
