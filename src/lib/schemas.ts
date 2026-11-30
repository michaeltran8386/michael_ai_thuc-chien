import { z } from 'zod';

export const RoleSchema = z.enum(['PM', 'BA', 'FE', 'BE']);
export type Role = z.infer<typeof RoleSchema>;

export const FeaturedProjectSchema = z.object({
  name: z.string().min(1),
  role: z.string().min(1),
});

export const ContactsSchema = z.object({
  email: z.string().email(),
  linkedin: z.string().url(),
  github: z.string().url(),
});

export const MemberSchema = z.object({
  id: z.string().min(1),
  fullName: z.string().min(1),
  role: RoleSchema,
  roleTitle: z.string().min(1),
  avatarUrl: z.string().url(),
  shortBio: z.string().min(1),
  skills: z.array(z.string().min(1)).min(1),
  experience: z.string().min(1),
  featuredProjects: z.array(FeaturedProjectSchema),
  contacts: ContactsSchema,
});
export type Member = z.infer<typeof MemberSchema>;

export const FeaturedTeamProjectSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  summary: z.string().min(1),
  techStack: z.array(z.string().min(1)),
  status: z.string().min(1),
});
export type FeaturedTeamProject = z.infer<typeof FeaturedTeamProjectSchema>;

export const TeamInfoSchema = z.object({
  name: z.string().min(1),
  slogan: z.string().min(1),
  description: z.string().min(1),
  contactEmail: z.string().email(),
  ctaLabel: z.string().min(1),
  featuredTeamProject: FeaturedTeamProjectSchema.optional(),
});
export type TeamInfo = z.infer<typeof TeamInfoSchema>;

export const SeedDataSchema = z.object({
  team: TeamInfoSchema,
  members: z.array(MemberSchema).length(4),
});
export type SeedData = z.infer<typeof SeedDataSchema>;

export const MembersResponseSchema = z.object({
  team: TeamInfoSchema,
  members: z.array(MemberSchema),
});
export type MembersResponse = z.infer<typeof MembersResponseSchema>;

export const MemberDetailResponseSchema = z.object({
  member: MemberSchema,
});
export type MemberDetailResponse = z.infer<typeof MemberDetailResponseSchema>;

export const ContactMessageInputSchema = z.object({
  name: z.string().trim().min(2, 'Vui lòng nhập họ và tên (tối thiểu 2 ký tự).'),
  email: z.string().trim().email('Email không hợp lệ.'),
  message: z.string().trim().min(10, 'Nội dung tin nhắn cần tối thiểu 10 ký tự.'),
});
export type ContactMessageInput = z.infer<typeof ContactMessageInputSchema>;

export const ContactMessageResponseSchema = z.object({
  ok: z.literal(true),
  id: z.string().min(1),
  submittedAt: z.string().min(1),
});
export type ContactMessageResponse = z.infer<typeof ContactMessageResponseSchema>;
