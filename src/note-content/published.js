// Published notes: each has passed the 5-gate review and owner approval. Newest first.
//
// A note with `withdrawn` keeps its URL but shows only the reason. Its full text stays in git
// history (a978241) and returns only after a new review and owner approval.

export const publishedNotes = [
  {
    slug: "rocker-bogie-belly-lift",
    number: "N-001",
    date: "2026-11-19",
    published: true,
    title: "Why add powered knees to a rocker-bogie rover?",
    project: "Salbotics Explorer 6 (six-wheel rover study)",
    withdrawn: {
      date: "1 December 2026",
      reason: [
        "The note's change history said revision 4 had been independently reviewed before it was published. " +
          "That review had not happened, so the statement was wrong.",
        "The figures described the 18 November 2026 design, which has changed since. A corrected version will " +
          "return at this address after it has been checked and approved.",
      ],
    },
  },
];
