export interface Testimonial {
  id: string;
  clientName: string;
  comment: string;
  rating: number;
}

export interface TestimonialsSummary {
  averageRating: number;
  totalCount: number;
}

export interface TestimonialsResult {
  testimonials: Testimonial[];
  summary: TestimonialsSummary | null;
}
