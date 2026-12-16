import type { Testimonial } from "@/components/TestimonialSection";

export const placeholderTestimonial: Testimonial = {
  id: "ian-curtis",
  name: "Ian Curtis",
  designation: "Director",
  image: "/testimonials/ian-curtis.webp",
  imageAlt: "Ian Curtis, beige blazer, white shirt, and black framed glasses",
  quote: [
    {
      text: "Everyone involved in SCI Ventures is committed to seeing more therapeutic options for people living with the injury. We believe promising scientific innovations will only become clinical therapies when entrepreneurs can access early-stage funding and guidance. Our fund has been created to prove that spinal cord injury is both ",
    },
    { text: "treatable", highlight: true },
    { text: " and " },
    { text: "investable.", highlight: true },
  ],
};
