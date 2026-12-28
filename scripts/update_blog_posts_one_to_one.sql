-- ==============================================================================
-- THE VEDIC SCHOOL — UPDATE BLOG POSTS FOR FREE ONE-TO-ONE CLASSES
-- ==============================================================================
-- NOTE: Do NOT run until ready to deploy. If trg_blog_posts_netlify_rebuild
-- is enabled in Supabase, updating published rows triggers a production rebuild.
--
-- Targets the 4 requested posts:
--   1. vedic-maths-vs-abacus
--   2. is-vedic-maths-useful
--   3. does-vedic-maths-actually-help (no Sunday/group/batch wording found)
--   4. best-vedic-maths-online-classes-for-kids
--
-- Before editing, verify live rows match the expected text. All edits are
-- wrapped in a transaction so you can inspect affected row counts safely.
-- ==============================================================================

begin;

-- 1. vedic-maths-vs-abacus
update public.blog_posts
set content = replace(
  content,
  $$**Vedic Maths, for ages 9 to 15:** builds fluency and confidence with numbers. I run a free group demo class every Sunday, so your child can try a real class before you decide anything. [Book a free demo class](https://www.thevedicschool.com/vedic-maths)$$,
  $$**Vedic Maths, for ages 9 to 15:** builds fluency and confidence with numbers. I offer a free one-to-one class, so your child can try a real class before you decide anything. [Register for a free class with Meenakshi.](https://www.thevedicschool.com/vedic-maths)$$
)
where slug = 'vedic-maths-vs-abacus';

-- 2. is-vedic-maths-useful
update public.blog_posts
set content = replace(
  content,
  $$**Vedic Maths, for ages 9 to 15:** I run a free group demo class every Sunday, so you can see how I teach a method, not just watch a child get a fast answer. [Book a free demo class](https://www.thevedicschool.com/vedic-maths)$$,
  $$**Vedic Maths, for ages 9 to 15:** I offer a free one-to-one class, so you can see how I teach a method, not just watch a child get a fast answer. [Register for a free class with Meenakshi.](https://www.thevedicschool.com/vedic-maths)$$
)
where slug = 'is-vedic-maths-useful';

-- 3. best-vedic-maths-online-classes-for-kids (tldr, quick_verdict, content, faqs)
update public.blog_posts
set
  tldr = (
    select jsonb_agg(
      case
        when value #>> '{}' = $$The Vedic School (my own school) runs live small-group classes for ages 9 to 15, with no more than 10 children per batch, a weekly doubt class and a free demo every Sunday.$$
        then to_jsonb($$The Vedic School (my own school) runs live one-to-one classes for ages 9 to 15, with time for your child's doubts and a free one-to-one class with me before you decide.$$::text)
        else value
      end
    )
    from jsonb_array_elements(tldr)
  ),
  quick_verdict = replace(
    quick_verdict,
    $$For understanding-first small-group classes for ages 9 to 15, try The Vedic School's free Sunday demo (it's my school, so I haven't scored it).$$,
    $$For understanding-first one-to-one classes for ages 9 to 15, register for a free one-to-one class with me at The Vedic School (it's my school, so I haven't scored it).$$
  ),
  content = replace(replace(replace(replace(replace(replace(replace(replace(replace(replace(replace(replace(
    content,
    $$| The Vedic School | Understanding-first small groups | Live groups of up to 10 | 9 to 15 | Yes, every Sunday | Shared after the free demo |$$,
    $$| The Vedic School | Understanding-first 1:1 classes | Live 1:1 | 9 to 15 | Yes, free 1:1 class | Shared after the free class |$$
  ),
    $$## 1. The Vedic School: best for understanding-first small-group classes$$,
    $$## 1. The Vedic School: best for understanding-first one-to-one classes$$
  ),
    $$The Vedic School teaches Vedic Maths live online to children aged 9 to 15, in small groups, using a three-step method:$$,
    $$The Vedic School teaches Vedic Maths live online to children aged 9 to 15, one-to-one, using a three-step method:$$
  ),
    $$- A weekly doubt class on top of regular lessons$$,
    $$- Time for your child's doubts in every class$$
  ),
    $$Live online classes of 1 hour, 4 to 5 classes a month, with no more than 10 children in a batch, plus one doubt class every week.$$,
    $$Live online one-to-one classes of 1 hour, 4 to 5 classes a month, with one child in every class and time for your child's doubts.$$
  ),
    $$| Small batches of up to 10, so the teacher can see each child's working | Fees aren't published on the website |$$ || chr(10) ||
    $$| A free demo class every Sunday before you decide | Not for children under 9 |$$ || chr(10) ||
    $$| A weekly doubt class, and Vedic methods linked back to school Maths | No 1:1 option for Vedic Maths |$$,
    $$| One-to-one classes, so the teacher sees all of your child's working | Fees aren't published on the website |$$ || chr(10) ||
    $$| A free one-to-one class with me before you decide | Not for children under 9 |$$ || chr(10) ||
    $$| Time for your child's doubts, and Vedic methods linked back to school Maths | |$$
  ),
    $$Not published. Fees are shared after the free demo.$$,
    $$Not published. Fees are shared after the free class.$$
  ),
    $$**Verdict:** Choose this if you want a child to understand why each method works before chasing speed. As it's my own school, weigh the facts above for yourself, and use the free Sunday demo to see a class first.$$,
    $$**Verdict:** Choose this if you want one-to-one teaching where your child understands why each method works before chasing speed. As it's my own school, weigh the facts above for yourself, and register for a free class with me to see how I teach first.$$
  ),
    $$- **Free demo classes:** offered by The Vedic School (every Sunday),$$,
    $$- **Free demo classes:** offered by The Vedic School (free one-to-one class),$$
  ),
    $$If you want understanding-first small-group classes for a child aged 9 to 15, start with The Vedic School's free Sunday demo. If you want the most published detail, AbacusTrainer and Kids Infinite Learning are the safest places to start, with 1:1 options, free trials and clear prices.$$,
    $$If you want understanding-first one-to-one classes for a child aged 9 to 15, register for a free class with me at The Vedic School. If you want 1:1 classes with the most published detail, AbacusTrainer and Kids Infinite Learning are the safest places to start, with free trials and clear prices.$$
  ),
    $$**Vedic Maths, for ages 9 to 15:** builds fluency and confidence with numbers. Join a free demo class any Sunday. [Book a free demo class](https://www.thevedicschool.com/vedic-maths)$$,
    $$**Vedic Maths, for ages 9 to 15:** builds fluency and confidence with numbers. I offer a free one-to-one class so your child can try a real class before you decide. [Register for a free class with Meenakshi.](https://www.thevedicschool.com/vedic-maths)$$
  ),
    $$The Vedic School (every Sunday),$$,
    $$The Vedic School (free one-to-one class),$$
  ),
  faqs = (
    select jsonb_agg(
      jsonb_build_object(
        'question', elem->>'question',
        'answer', replace(replace(replace(replace(
          elem->>'answer',
          $$The Vedic School (my own school) runs understanding-first small-group classes for ages 9 to 15, with a free demo every Sunday.$$,
          $$The Vedic School (my own school) runs understanding-first one-to-one classes for ages 9 to 15, starting with a free one-to-one class.$$
        ),
          $$The Vedic School shares its fees after the free demo,$$,
          $$The Vedic School shares its fees after the free class,$$
        ),
          $$The Vedic School (every Sunday),$$,
          $$The Vedic School (free one-to-one class),$$
        ),
          $$Small groups work well when they're genuinely small. Bhanzu caps classes at four, and The Vedic School at 10.$$,
          $$The Vedic School teaches 1:1. Small groups work well when they're genuinely small; Bhanzu caps classes at four.$$
        )
      )
    )
    from jsonb_array_elements(faqs) as elem
  )
where slug = 'best-vedic-maths-online-classes-for-kids';

-- Verify before committing (optional):
-- select slug, quick_verdict, tldr, faqs from public.blog_posts where slug = 'best-vedic-maths-online-classes-for-kids';

commit;
