# NextDesign Accessibility Requirements

NextDesign targets accessible-by-default experiences. Product teams must validate the implementation; this document is a design contract, not proof of conformance.

## Baseline

Use WCAG 2.2 Level AA as the baseline for web experiences unless a stricter applicable requirement is defined by the product, institution or law.

## Design requirements

- All functionality must be operable with a keyboard where a keyboard interface is applicable.
- Visible keyboard focus must be clear and must not be fully obscured by sticky or overlay content.
- Text and essential UI graphics must meet applicable contrast requirements.
- Color must not be the sole carrier of meaning.
- Touch/click targets must be sufficiently usable and spaced for the intended context.
- Headings, landmarks and content hierarchy must be logically designed.
- Form controls require persistent labels and understandable instructions/errors.
- Status changes that occur without focus movement need an accessible announcement strategy in implementation.
- Zoom/reflow must not remove essential content or functionality.
- Motion must respect reduced-motion preferences where applicable.
- Authentication and critical workflows must avoid unnecessary cognitive barriers.

## Inclusive content

Use plain, specific language. Avoid unexplained acronyms, ambiguous action labels and blame-oriented error messages. Instructions should describe how to recover.

## RTL and multilingual accessibility

Arabic layouts must be tested in RTL rather than treated as a simple translation. Mixed-direction identifiers, numbers and technical strings need explicit review. Language changes must be exposed correctly in implementation for assistive technologies.

## Validation evidence

For significant releases, the work record should link:

- keyboard review,
- contrast checks,
- screen-reader review for critical flows,
- zoom/reflow review,
- localization/RTL review,
- known limitations and follow-up issues.

Automated tooling can assist but cannot replace human accessibility review.

