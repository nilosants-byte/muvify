import { Platform } from "react-native";
import * as Device from "expo-device";
import { TERMS_VERSION } from "../../config/legal";

export type UserRole = "CLIENT" | "PROVIDER" | "ADMIN";
export type PaymentMethod = "CARD" | "CREDIT_CARD" | "DEBIT_CARD" | "PIX";
export type ProviderServiceMode = "PRESENTIAL_ONLY" | "HOME_VISIT_ONLY" | "BOTH";

export type ProviderFixedLocation = {
  id: string;
  name: string;
  address?: string | null;
  latitude?: number | null;
  longitude?: number | null;
  radiusKm?: number | null;
};

export type AuthUser = {
  id: string;
  name: string;
  apelido?: string | null;
  email: string;
  role: UserRole;
  phone?: string | null;
  photoUrl?: string | null;
  emailVerifiedAt?: string | null;
  twoFactorEnabled?: boolean;
  // Épico de Frentes, Frente 11, Lote 1/2: nada indicava ao app que os
  // termos vigentes mudaram - usuário antigo ficava sob versão
  // desatualizada indefinidamente, sem gate de re-aceite nenhum.
  needsReconsent?: boolean;
  createdAt?: string;
  providerProfile?: {
    id: string;
    displayName: string;
    bio: string;
    photoUrl?: string | null;
    presentationVideoUrl?: string | null;
    presentationVideoThumbUrl?: string | null;
    experienceYears: number;
    priceCents: number;
    serviceRadiusKm?: number | null;
    latitude?: number | null;
    longitude?: number | null;
    serviceMode?: ProviderServiceMode | null;
    fixedLocations?: ProviderFixedLocation[] | null;
    excludedLocations?: string[] | null;
    specialties?: string[] | null;
    categoryLinks?: Array<{
      categoryId: string;
      category?: Category;
    }>;
    mpAccountId?: string | null;
  } | null;
};

export type AuthResponse = {
  user: AuthUser;
  accessToken: string;
  refreshToken: string;
};

export type AuthLoginTwoFactorChallenge = {
  requiresTwoFactor: true;
  challengeToken: string;
};

export type AuthLoginResponse = AuthResponse | AuthLoginTwoFactorChallenge;

export type ForgotPasswordResponse = {
  message: string;
  resetToken?: string;
};

export type ForgotPasswordChannel = "EMAIL";

export type Category = {
  id: string;
  name: string;
  description?: string | null;
};

export type ProviderSummary = {
  id: string;
  displayName: string;
  bio: string;
  photoUrl?: string | null;
  specialties?: string[] | null;
  age?: number | null;
  experienceYears: number;
  priceCents: number;
  averageRating?: number;
  totalReviews?: number;
  /** @deprecated use averageRating */ avgRating?: number;
  /** @deprecated use totalReviews */ reviewCount?: number;
  serviceRadiusKm?: number | null;
  latitude?: number | null;
  longitude?: number | null;
  serviceMode?: ProviderServiceMode | null;
  fixedLocations?: ProviderFixedLocation[] | null;
  excludedLocations?: string[] | null;
  minBookingNoticeHours?: number;
  distanceKm?: number;
  // Bloco 7 (programa 100 Fundadores): selo visual público.
  isFounder?: boolean;
  // Achado em teste manual (2026-10-10): menor preço ativo entre as ofertas
  // de consultoria/combo do profissional, pra exibir "a partir de" direto
  // no card compacto sem precisar abrir o perfil completo. null quando ele
  // não oferece nenhuma consultoria online no momento.
  onlineConsultancyFromCents?: number | null;
};

export type ProviderCategoryLink = {
  categoryId: string;
  category?: Category;
};

export type ProviderReview = {
  id: string;
  rating: number;
  comment?: string | null;
  providerResponse?: string | null;
  providerRespondedAt?: string | null;
  createdAt: string;
  user?: {
    id: string;
    name?: string;
  };
};

export type ProviderDetail = ProviderSummary & {
  presentationVideoUrl?: string | null;
  presentationVideoThumbUrl?: string | null;
  user?: {
    id: string;
    name?: string;
    email?: string;
    phone?: string | null;
  };
  categoryLinks?: ProviderCategoryLink[];
  availabilities?: Availability[];
  reviews?: ProviderReview[];
};

export type ProviderSchedulePreviewDay = {
  date: string;
  weekday: number;
  label: string;
  availableSlots: string[];
  occupiedSlots: string[];
};

export type ProviderSchedulePreview = {
  providerId: string;
  timezone: string;
  days: ProviderSchedulePreviewDay[];
};

export type Booking = {
  id: string;
  status: "PENDING" | "CONFIRMED" | "COMPLETED" | "CANCELLED";
  scheduledAt: string;
  priceCents?: number;
  currency?: string;
  notes?: string | null;
  sessionLocation?: string | null;
  providerId: string;
  clientId: string;
  categoryId: string;
  // Frente 5 (Descoberta, agendamento e agenda), Lote 12: nenhuma
  // distinção visual entre sessão avulsa e sessão de pacote nos cards da
  // agenda — presente quando a sessão foi debitada de um pacote
  // presencial em vez de cobrada avulsa.
  packageId?: string | null;
  clientConfirmedAt?: string | null;
  providerConfirmedAt?: string | null;
  completedAt?: string | null;
  confirmationDeadlineAt?: string | null;
  attendanceCodeValidatedAt?: string | null;
  createdAt?: string;
  updatedAt?: string;
  category?: Category;
  provider?: {
    id: string;
    displayName?: string;
    photoUrl?: string | null;
    crefValidationStatus?: "PENDING" | "IN_REVIEW" | "APPROVED" | "REJECTED";
    user?: {
      id: string;
      name?: string;
      phone?: string | null;
      suspendedAt?: string | null;
    };
  };
  client?: {
    id: string;
    name?: string;
    email?: string;
    phone?: string | null;
    photoUrl?: string | null;
  };
  payment?: PaymentStatusResponse;
  noShowReport?: {
    id: string;
    reportedUserId: string;
    reportedByUserId: string;
    status: "PENDING" | "CONTESTED" | "RESOLVED" | "WITHDRAWN";
    contestDeadlineAt: string;
    contestedAt: string | null;
    resolvedAt: string | null;
  } | null;
  // Achado em teste manual (2026-10-16): sem isso, o app não sabia
  // diferenciar "ainda não contestei" de "já contestei, em análise" —
  // só existe no máximo 1 (um caso por booking, filtrado no servidor).
  disputeCases?: Array<{ id: string; status: "OPEN" | "RESOLVED"; createdAt: string }>;
};

export type CompletionProofInput = {
  imageBase64: string;
  mimeType: "image/jpeg" | "image/jpg" | "image/png" | "image/webp";
  cameraFacing: "FRONT" | "BACK";
};

export type AttendanceCodeResponse = {
  bookingId: string;
  available: boolean;
  releaseAt?: string;
  code?: string | null;
  generatedAt?: string | null;
  expiresAt?: string | null;
  validated: boolean;
  validatedAt?: string | null;
  qrToken?: string | null;
  qrDeepLink?: string | null;
};

export type ServiceOfferKind =
  | "PRESENTIAL"
  | "ONLINE_CONSULTANCY"
  | "ONLINE_CONSULTANCY_SPECIALIZED"
  | "COMBO";

export type OfferBillingCycle =
  | "DAILY"
  | "WEEKLY"
  | "MONTHLY"
  | "QUARTERLY"
  | "SEMIANNUAL"
  | "ANNUAL";

export type ConsultancyPaymentMethod = "CREDIT_CARD" | "DEBIT_CARD" | "PIX";

export type PresentialPackageMode = "FIXED_RECURRING" | "FLEXIBLE_CREDITS";

export type ProviderServiceOffer = {
  id: string;
  providerId: string;
  kind: ServiceOfferKind;
  title: string;
  billingCycle: OfferBillingCycle;
  daysPerWeek?: number | null;
  comboPresentialDaysPerWeek?: number | null;
  comboOnlineDaysPerWeek?: number | null;
  priceCents: number;
  basePriceUpdatedAt: string;
  isPromotion: boolean;
  promotionPriceCents?: number | null;
  promotionEndsAt?: string | null;
  isPromotionActive?: boolean;
  effectivePriceCents?: number;
  kindDescription?: string | null;
  basePriceChangeLockedUntil?: string;
  promotionLabel?: string | null;
  isActive: boolean;
  createdAt?: string;
  updatedAt?: string;
  // Pacote presencial (assinatura cobrada em ciclos) - so PRESENTIAL/COMBO
  presentialPackageMode?: PresentialPackageMode | null;
  presentialHasFixedTerm?: boolean;
  presentialTotalCycles?: number | null;
  presentialSessionsPerCycle?: number | null;
  comboPresentialShareCents?: number | null;
  comboConsultancyShareCents?: number | null;
  acceptsPix?: boolean;
  acceptsDebitCard?: boolean;
  acceptsCreditCard?: boolean;
  // Consultoria (ONLINE_CONSULTANCY/SPECIALIZED/metade online do COMBO):
  // validade padrão (em dias) de cada ficha entregue — a cada renovação, a
  // ficha nova é cobrada de novo no mesmo valor da oferta.
  fichaValidityDays?: number | null;
  // Presencial/combo: local de atendimento específico desta oferta — null
  // herda o serviceMode geral do perfil do profissional.
  offerServiceMode?: ProviderServiceMode | null;
};

export type PromotionFeedItem = {
  offerId: string;
  providerId: string;
  providerName: string;
  providerPhotoUrl?: string | null;
  specialty: string;
  itemInPromotion: string;
  promotionalPriceCents: number;
  basePriceCents?: number;
  promotionEndsAt?: string | null;
  kind: ServiceOfferKind;
  billingCycle: OfferBillingCycle;
  daysPerWeek?: number | null;
  comboPresentialDaysPerWeek?: number | null;
  comboOnlineDaysPerWeek?: number | null;
};

export type ProviderConsultancyCatalog = {
  provider: {
    id: string;
    displayName: string;
    photoUrl?: string | null;
    specialties: string[];
    // Bloco 7 (programa 100 Fundadores): selo visual público.
    isFounder?: boolean;
    // Preço da aula avulsa (independente de oferta/pacote publicado).
    priceCents: number;
  };
  onlineConsultancyEnabled: boolean;
  offers: ProviderServiceOffer[];
  prebuiltPlanPreviews: Array<{
    id: string;
    title: string;
    description?: string | null;
    exerciseCount: number;
  }>;
};

export type ConsultancyRequest = {
  id: string;
  providerId: string;
  clientId: string;
  trainingNeedText?: string | null;
  limitationText?: string | null;
  extraInfoText?: string | null;
  providerResponseText?: string | null;
  status:
    | "OPEN"
    | "RESPONDED"
    | "ACCEPTED"
    | "REFUSED"
    | "EXPIRED"
    | "EXPIRED_REFUNDED"
    | "ARCHIVED";
  quotedOfferId?: string | null;
  respondedAt?: string | null;
  clientDecisionAt?: string | null;
  createdAt: string;
  updatedAt: string;
  provider?: {
    id: string;
    displayName: string;
    photoUrl?: string | null;
    user?: {
      id: string;
      name?: string;
    };
  };
  client?: {
    id: string;
    name?: string;
    email?: string;
  };
  quotedOffer?: ProviderServiceOffer | null;
  contract?: ConsultancyContract | null;
};

export type ConsultancyContract = {
  id: string;
  requestId: string;
  providerId: string;
  clientId: string;
  offerId: string;
  // Bloco 1/2 (aluno externo): MARKETPLACE é o fluxo normal (pago, com
  // comissão); EXTERNAL é o aluno que o profissional já tinha fora do app,
  // cadastrado por convite — sem cobrança, sem comissão.
  origin?: "MARKETPLACE" | "EXTERNAL";
  status: "PENDING_PAYMENT" | "ACTIVE" | "DELIVERED" | "CANCELLED" | "REFUNDED_EXPIRED" | "ARCHIVED";
  paymentMethod?: ConsultancyPaymentMethod | null;
  paymentStatus: "PENDING" | "AUTHORIZED" | "CAPTURED" | "CANCELED" | "REFUNDED" | "PARTIALLY_REFUNDED" | "FAILED";
  paymentAmountCents: number;
  deliveryDeadlineAt: string;
  deliveredAt?: string | null;
  refundedAt?: string | null;
  offer?: ProviderServiceOffer;
  provider?: {
    id: string;
    displayName: string;
    photoUrl?: string | null;
  };
  trainingPlans?: TrainingPlan[];
};

export type TrainingPlanExercise = {
  id: string;
  sortOrder: number;
  name: string;
  repetitionsSets: string;
  load: string;
  restSeconds?: number | null;
  restLabel?: string | null;
  demoVideoUrl?: string | null;
  exerciseId?: string | null;
  exercise?: {
    id: string;
    name: string;
    category: string;
    description?: string | null;
    mediaUrl?: string | null;
    mediaType?: ExerciseMediaType | null;
  } | null;
};

export type TrainingPlan = {
  id: string;
  providerId: string;
  contractId?: string | null;
  title: string;
  description?: string | null;
  isPrebuilt: boolean;
  isActive: boolean;
  validUntil?: string | null;
  isVigente?: boolean;
  exercises: TrainingPlanExercise[];
};

// Bloco 2 (aluno externo): convite que o profissional gera pra um aluno que
// já era dele fora do app confirmar o vínculo.
export type ExternalStudentInviteChannel = "WHATSAPP" | "EMAIL";

export type ExternalStudentInvite = {
  id: string;
  studentName: string;
  channel: ExternalStudentInviteChannel;
  phone?: string | null;
  email?: string | null;
  expiresAt: string;
  createdAt: string;
};

// Bloco 4 (aluno externo): check-in periódico trimestral (90 dias) — só vínculos
// vencidos (dueAt <= agora) aparecem aqui.
export type ExternalCheckIn = {
  contractId: string;
  studentName: string;
  dueAt: string;
};

// Bloco 3 (exclusividade de marketplace) — resumo do vínculo ativo do
// cliente, usado tanto pra travar Home/navegação quanto pro card de plano
// da aba "Meu Personal".
export type ActiveEngagementSummary =
  | { hasActive: false }
  | {
      hasActive: true;
      providerId: string;
      providerName: string;
      providerPhotoUrl?: string | null;
      crefApproved: boolean;
      kind: "PRESENTIAL" | "ONLINE_CONSULTANCY" | "ONLINE_CONSULTANCY_SPECIALIZED" | "COMBO";
      priceCents: number;
      billingCycle: string;
      contractId?: string | null;
      packageId?: string | null;
      // Raio-X pós-épico: vínculo puramente avulso (agendamento sem
      // contrato/pacote) — presente só quando os dois acima são null.
      bookingId?: string | null;
      // Raio-X pós-épico (achado alto): oferta real do catálogo por trás do
      // vínculo — null só pra vínculo booking avulso.
      offerId?: string | null;
      // Raio-X pós-épico (achado baixo): "EXTERNAL" é aluno cadastrado
      // manualmente pelo profissional (Bloco 1) — Muvify não intermedia,
      // sem cobrança. null pra vínculo via pacote presencial/booking avulso.
      origin?: "MARKETPLACE" | "EXTERNAL" | null;
      upcomingSessions: Array<{
        bookingId: string;
        scheduledAt: string;
        sessionLocation?: string | null;
        status: "PENDING" | "CONFIRMED" | "CANCELLED" | "COMPLETED";
      }>;
    };

export type ExternalStudentInvitePreview = {
  studentName: string;
  provider: {
    // Realinhamento com o Will (2026-08-25, Bloco 2): usado pra comparar com
    // o vínculo ativo atual do cliente e avisar quando aceitar for trocar
    // de profissional.
    id: string;
    displayName: string;
    photoUrl?: string | null;
    crefApproved: boolean;
  };
};

export type TrainingPlanCompletion = {
  id: string;
  clientId: string;
  providerId: string;
  trainingPlanId: string;
  contractId?: string | null;
  notes?: string | null;
  completedAt: string;
};

export type MyTrainingResponse = {
  locked: boolean;
  waitingDelivery: Array<{
    contractId: string;
    providerId?: string;
    origin?: "MARKETPLACE" | "EXTERNAL";
    providerName: string;
    deliveryDeadlineAt: string;
    status: "PENDING_PAYMENT" | "ACTIVE" | "DELIVERED" | "CANCELLED" | "REFUNDED_EXPIRED" | "ARCHIVED";
    paymentStatus?: string;
    paymentMethod?: string | null;
    // Frente 9 (segunda camada), Lote 3: QR/copia-e-cola do Pix pendente de
    // um contrato de consultoria - antes era devolvido só na resposta
    // síncrona de decideRequest e se perdia se o app fechasse antes do
    // usuário escanear.
    pix: { qrCodeUrl: string | null; copyAndPasteCode: string | null; expiresAt: string | null } | null;
  }>;
  contracts: ConsultancyContract[];
};

export type Favorite = {
  id: string;
  userId: string;
  providerId: string;
  provider?: ProviderSummary & {
    user?: {
      id: string;
      name?: string;
      phone?: string | null;
    };
  };
};

export type Availability = {
  id: string;
  weekday: number;
  startTime: string;
  endTime: string;
  isActive: boolean;
};

export type ProviderAccountStatus = {
  hasAccount: boolean;
  accountId?: string;
  chargesEnabled: boolean;
  payoutsEnabled: boolean;
  needsReconnect?: boolean;
};

export type ProviderCredentialsDocument = {
  id?: string;
  name: string;
  uri: string;
  mimeType?: string | null;
  createdAt?: string;
};

export type ProviderCredentials = {
  providerId: string;
  crefNumber?: string | null;
  crefDocumentUrl?: string | null;
  credentials: ProviderCredentialsDocument[];
  crefValidatedAt?: string | null;
  crefValidationStatus?: "PENDING" | "IN_REVIEW" | "APPROVED" | "REJECTED";
  crefRejectionReason?: string | null;
  crefRejectionCount?: number;
  crefReviewedAt?: string | null;
};

export type AdminDashboardOverview = {
  summary: {
    activeUsers: number;
    totalUsers: number;
    totalProviders: number;
    totalClients: number;
  };
  rankings: {
    byRegion: Array<{ label: string; bookingsCount: number }>;
    byCity: Array<{ label: string; bookingsCount: number }>;
    byNeighborhood: Array<{ label: string; bookingsCount: number }>;
  };
  newUsersChart: {
    month: number;
    year: number;
    total: number;
    data: Array<{
      day: number;
      date: string;
      usersCount: number;
    }>;
  };
  attentionNeeded: {
    revenueThisMonthCents: number;
    commissionThisMonthCents: number;
    openDisputesCount: number;
    pendingDebtsCount: number;
    pendingDebtsAmountCents: number;
    crefInReviewCount: number;
    openTicketsCount: number;
    overdueSupportTicketsCount: number;
    pendingReportsCount: number;
  };
};

export type AdminReportType = "feed-post" | "booking-message" | "consultancy-message";

export type AdminReport = {
  type: AdminReportType;
  reportId: string;
  reason: string | null;
  status: "PENDING" | "DISMISSED" | "ACTIONED";
  createdAt: string;
  reporter: { id: string; name: string; email: string };
  contentId: string;
  contentPreview: string;
  contentAuthor: { id: string; name: string; email: string } | null;
  contentHidden: boolean;
};

export type AdminCrefQueueItem = ProviderCredentials & {
  user: {
    id: string;
    name: string;
    email: string;
    phone?: string | null;
  };
  createdAt: string;
  updatedAt: string;
};

export type AdminCrefQueuePage = {
  items: AdminCrefQueueItem[];
  total: number;
  offset: number;
  take: number;
  hasMore: boolean;
};

export type MySupportTicket = {
  id: string;
  subject?: string | null;
  message: string;
  status: "OPEN" | "ANSWERED";
  adminResponse?: string | null;
  respondedAt?: string | null;
  parentTicketId?: string | null;
  createdAt: string;
};

export type AdminSupportTicket = {
  id: string;
  subject?: string | null;
  message: string;
  status: "OPEN" | "ANSWERED";
  adminResponse?: string | null;
  respondedAt?: string | null;
  createdAt: string;
  updatedAt: string;
  user: {
    id: string;
    name: string;
    email: string;
    role: UserRole;
  };
  respondedBy?: {
    id: string;
    name: string;
    email: string;
  } | null;
  indicators: {
    hasOpenDebt: boolean;
    hasOpenDispute: boolean;
    isSuspended: boolean;
  };
};

export type AdminChatAuditSessionSummary = {
  bookingId: string;
  chatStartedAt: string;
  chatLastMessageAt: string;
  messageCount: number;
  bookingScheduledAt: string;
  sessionLocation?: string | null;
  priceCents: number;
  currency: string;
  serviceType: string;
  client: {
    id: string;
    name: string;
    email: string;
  };
  provider: {
    profileId: string;
    userId: string;
    name: string;
    email: string;
  };
};

export type AdminChatAuditSessionListResponse = {
  items: AdminChatAuditSessionSummary[];
  nextCursor: string | null;
};

export type AdminChatAuditMessage = {
  id: string;
  senderId: string | null;
  senderName: string | null;
  senderEmail: string | null;
  isSystem: boolean;
  content: string;
  readAt: string | null;
  createdAt: string;
};

export type AdminChatAuditSessionMessagesResponse = {
  session: AdminChatAuditSessionSummary;
  messages: AdminChatAuditMessage[];
  nextCursor: string | null;
};

export type AdminLookupUser = {
  id: string;
  name: string;
  email?: string;
  documentMasked?: string | null; // Backend retorna mascarado: "***.***.***-XX"
  /** @deprecated Usar documentMasked */
  document?: string | null;
};

export type AdminLookupCrefResult = {
  user: AdminLookupUser;
  cref: {
    id: string;
    crefNumber: string | null;
    crefDocumentUrl: string | null;
    credentialDocuments: unknown;
    crefValidationStatus: string;
    crefValidatedAt: string | null;
    crefRejectionReason: string | null;
    crefReviewedAt: string | null;
  };
} | null;

export type AdminLookupChatItem = {
  bookingId: string;
  scheduledAt: string;
  sessionLocation: string | null;
  chatStartedAt: string;
  messageCount: number;
};

export type AdminLookupChatsResult = {
  provider: AdminLookupUser | null;
  client: AdminLookupUser | null;
  items: AdminLookupChatItem[];
};

export type AdminLookupBookingItem = {
  bookingId: string;
  scheduledAt: string;
  sessionLocation: string | null;
  status: string;
  priceCents: number;
  currency: string;
  paymentMethod: string | null;
  paymentStatus: string | null;
};

export type AdminLookupBookingsResult = {
  provider: Pick<AdminLookupUser, "id" | "name" | "email" | "documentMasked"> | null;
  client: Pick<AdminLookupUser, "id" | "name" | "email" | "documentMasked"> | null;
  items: AdminLookupBookingItem[];
};

export type AdminLookupBookingDetail = {
  id: string;
  scheduledAt: string;
  sessionLocation: string | null;
  notes: string | null;
  status: string;
  priceCents: number;
  currency: string;
  attendanceCodeValidatedAt: string | null;
  clientConfirmedAt: string | null;
  providerConfirmedAt: string | null;
  completedAt: string | null;
  createdAt: string;
  client: { id: string; name: string; email: string; documentMasked?: string | null };
  provider: {
    id: string;
    displayName: string;
    crefNumber: string | null;
    user: { id: string; email: string; documentMasked?: string | null };
  };
  category: { name: string } | null;
  payment: {
    method: string;
    status: string;
    amountCents: number;
    currency: string;
    authorizedAt: string | null;
    capturedAt: string | null;
    canceledAt: string | null;
    refundedAt: string | null;
    failureReason: string | null;
  } | null;
};

export const PROFESSIONAL_SPECIALTIES = [
  "Hipertrofia",
  "Emagrecimento",
  "Corrida",
  "Alongamento",
  "Reabilitação e Lesão",
  "LPO (Levantamento de Peso Olímpico)",
  "Fisiculturismo",
  "Grupos Especiais",
  "Saúde da Mulher",
  "Treino Intervalado (HIIT)",
] as const;

export type AnamnesisGoal =
  | "EMAGRECIMENTO"
  | "HIPERTROFIA"
  | "CONDICIONAMENTO_FISICO"
  | "REABILITACAO"
  | "PERFORMANCE_ESPORTIVA"
  | "SAUDE_GERAL";

export type AnamnesisAnswers = {
  personalData?: {
    fullName?: string;
    birthDate?: string;
    age?: string;
    sex?: string;
    weightKg?: string;
    heightM?: string;
    phone?: string;
    email?: string;
    fullAddress?: string;
    emergencyContact?: string;
  };
  objectives?: {
    selected?: AnamnesisGoal[];
    other?: string;
    mainObjective?: string;
    targetTimeframe?: string;
  };
  healthHistory?: {
    hasDiagnosedDisease?: boolean;
    diagnosedDiseaseDetails?: string;
    hadSurgery?: boolean;
    surgeryDetails?: string;
    hasInjuries?: boolean;
    injuriesDetails?: string;
    hasCurrentPain?: boolean;
    currentPainDetails?: string;
    hasCardiacProblems?: boolean;
    hasHypertension?: boolean;
    hasDiabetes?: boolean;
    hasRespiratoryProblems?: boolean;
  };
  medicationAndSupplements?: {
    usesMedication?: boolean;
    medicationDetails?: string;
    usesSupplements?: boolean;
    supplementsDetails?: string;
    usedHormones?: boolean;
    hormonesDetails?: string;
  };
  familyHistory?: {
    hasCardiacDisease?: boolean;
    hasHypertension?: boolean;
    hasDiabetes?: boolean;
    hasObesity?: boolean;
    hasOrthopedicProblems?: boolean;
    other?: string;
  };
  activityHistory?: {
    hasTrainedBefore?: boolean;
    trainingDuration?: string;
    weeklyFrequency?: string;
    hadProfessionalSupport?: boolean;
    practicedModalities?: string;
    stopReason?: string;
  };
  lifestyle?: {
    sleepHours?: string;
    sleepQuality?: "BOA" | "REGULAR" | "RUIM";
    stressLevel?: "BAIXO" | "MODERADO" | "ALTO";
    alcoholConsumption?: "NAO" | "SOCIAL" | "FREQUENTE";
    smokes?: boolean;
    workRoutine?: "SEDENTARIA" | "MODERADAMENTE_ATIVA" | "MUITO_ATIVA";
  };
  nutrition?: {
    mealsPerDay?: string;
    followsDiet?: boolean;
    dietDetails?: string;
    waterIntake?: string;
    hasBingeEating?: boolean;
    avoidedFoods?: string;
  };
  limitations?: {
    physicalLimitations?: string;
    restrictedExercises?: string;
  };
  behavior?: {
    trainingMotivation?: string;
    biggestConsistencyDifficulty?: string;
    quitBeforeReason?: string;
  };
  imageAuthorization?: {
    allowImageUse?: boolean;
  };
  parq?: {
    hasHeartCondition?: boolean;
    chestPainDuringExercise?: boolean;
    chestPainAtRestLastMonth?: boolean;
    dizzinessOrFainting?: boolean;
    jointProblemsWithExercise?: boolean;
    usesCardiacMedication?: boolean;
    hasOtherExerciseRestriction?: boolean;
  };
  responsibilityTermAccepted?: boolean;
};

export type ClientAnamnesisProfile = {
  id: string | null;
  clientId: string;
  status: "DRAFT" | "COMPLETED";
  answers: AnamnesisAnswers | null;
  completedAt: string | null;
  createdAt: string | null;
  updatedAt: string | null;
};

export type SecurityRecoveryEmailResponse = {
  recoveryEmail: string;
  accountEmail: string;
  custom: boolean;
};

export type ConnectedSession = {
  id: string;
  userAgent: string | null;
  lastActiveAt: string;
  isCurrent: boolean;
};

export type ProviderStudentServiceKind =
  | "PRESENTIAL"
  | "ONLINE_CONSULTANCY"
  | "ONLINE_CONSULTANCY_SPECIALIZED"
  | "COMBO";

export type ProviderStudentServiceEntry = {
  serviceKind: ProviderStudentServiceKind;
  serviceLabel: string;
  valueCents: number;
  active: boolean;
  nextSessionAt: string | null;
  validUntil: string | null;
  paymentPastDue: boolean;
};

export type ProviderStudent = {
  clientId: string;
  name: string;
  email: string;
  phone: string | null;
  profilePhotoUrl: string | null;
  anamnesisPending: boolean;
  trainingPlanPending: boolean;
  fichaRenewalPending: boolean;
  fichaValidUntil?: string | null;
  active: boolean;
  paymentPastDue: boolean;
  totalValueCents: number;
  services: ProviderStudentServiceEntry[];
  totalBookings: number;
  totalContracts: number;
  lastActivityAt: string;
};

export type ProviderDashboardStudentsResponse = {
  providerId: string;
  totalStudents: number;
  serviceCounts: Record<"ALL" | ProviderStudentServiceKind, number>;
  students: ProviderStudent[];
};

export type ProviderStudentPhysicalAssessment = {
  id: string | null;
  providerId: string;
  clientId: string;
  weight: string | null;
  height: string | null;
  imc: string | null;
  bodyFatPercent: string | null;
  muscleMass: string | null;
  circumferences: string | null;
  waist: string | null;
  hip: string | null;
  chest: string | null;
  arm: string | null;
  thigh: string | null;
  createdAt: string | null;
  updatedAt: string | null;
  /** Frente 4 (segunda camada), Lote 1: vínculo com o aluno é anterior à janela de retenção de dados de saúde (365 dias) — os campos acima vêm sempre null, mas o histórico real continua existindo no banco. */
  healthDataAccessRestricted?: boolean;
};

export type ProviderStudentManagementDetail = {
  student: {
    id: string;
    name: string;
    email: string;
    phone: string | null;
    profilePhotoUrl: string | null;
    memberSince: string;
  };
  anamnesis: {
    id: string | null;
    status: "DRAFT" | "COMPLETED";
    completedAt: string | null;
    answers: AnamnesisAnswers | null;
    /** Frente 4 (segunda camada), Lote 1: mesmo sinalizador de ProviderStudentPhysicalAssessment. */
    healthDataAccessRestricted?: boolean;
  };
  physicalAssessment: ProviderStudentPhysicalAssessment;
  serviceSummary: {
    presentialBookings: number;
    onlineConsultancyContracts: number;
    specializedConsultancyContracts: number;
    comboContracts: number;
  };
  presentialHistory: unknown[];
  presentialPackages: Array<{
    id: string;
    status: "PENDING_PAYMENT" | "ACTIVE" | "PAST_DUE" | "CANCELLED" | "EXPIRED";
    mode: string;
    cycleAmountCents: number;
    sessionsPerCycle: number;
    creditsRemainingThisCycle: number;
    validUntil: string | null;
    createdAt: string;
    offer: { title: string };
  }>;
  consultancyContracts: Array<{
    id: string;
    status: string;
    paymentAmountCents: number;
    paymentInstallments: number;
    createdAt: string;
    deliveredAt: string | null;
    validUntil: string | null;
    isVigente: boolean;
    offer: {
      id: string;
      kind: ProviderStudentServiceKind;
      title: string;
      billingCycle: string;
      priceCents: number;
    };
    trainingPlans: Array<{
      id: string;
      title: string;
      description: string | null;
      validUntil: string | null;
      isVigente: boolean;
      createdAt: string;
    }>;
  }>;
  trainingCompliance: {
    completionCount: number;
    latestCompletions: unknown[];
  };
};

export type ProviderAccountCreate = {
  accountId: string;
  onboardingUrl: string;
};

export type PaymentStatusResponse = {
  id: string;
  method: PaymentMethod;
  failureReason?: string | null;
  status:
    | "PENDING_AUTH"
    | "AUTHORIZING"
    | "AUTHORIZED"
    | "CAPTURED"
    | "CANCELED"
    | "REFUNDED"
    | "PARTIALLY_REFUNDED"
    | "FAILED";
  amountCents: number;
  currency: string;
  bookingId: string;
};

export type PixChargeResponse = {
  paymentId: string;
  bookingId: string;
  method: PaymentMethod;
  status: PaymentStatusResponse["status"];
  amountCents: number;
  pix: {
    qrCodeUrl: string | null;
    copyAndPasteCode: string | null;
    hostedInstructionsUrl: string | null;
    expiresAt: string | null;
  } | null;
};

export type PushDevice = {
  id: string;
  token: string;
  platform: "IOS" | "ANDROID" | "WEB" | "UNKNOWN";
  appVersion?: string | null;
  deviceName?: string | null;
  isActive: boolean;
  invalidAt?: string | null;
  lastSeenAt: string;
  createdAt: string;
  updatedAt: string;
};

export type NotificationInboxItem = {
  id: string;
  title: string;
  body: string;
  data?: Record<string, string | number | boolean> | null;
  readAt?: string | null;
  createdAt: string;
};

export type CustomerPaymentStatus = {
  configured: boolean;
  hasCustomer: boolean;
  hasDefaultPaymentMethod: boolean;
  hasOutstandingDebt: boolean;
};

export type CustomerCardSummary = {
  id: string;
  nickname: string;
  brand: string;
  last4: string;
  funding: "CREDIT" | "DEBIT" | "UNKNOWN";
  expMonth: number | null;
  expYear: number | null;
  isDefault: boolean;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
};

export type CustomerSetupIntent = {
  setupIntentId: string;
  setupIntentClientSecret: string;
  customerId: string;
  ephemeralKeySecret: string;
  mpPublicKey?: string;
};

type HttpMethod = "GET" | "POST" | "PATCH" | "PUT" | "DELETE";

type RequestConfig = {
  method?: HttpMethod;
  token?: string;
  body?: unknown;
};

export type ExerciseMediaType = "YOUTUBE" | "VIDEO" | "IMAGE" | "GIF";

export type Exercise = {
  id: string;
  providerId?: string | null;
  name: string;
  category: string;
  description?: string | null;
  defaultRepetitionsSets?: string | null;
  defaultRestLabel?: string | null;
  mediaUrl?: string | null;
  mediaType?: ExerciseMediaType | null;
  isPrebuilt: boolean;
  createdAt: string;
  updatedAt: string;
};

export const EXERCISE_CATEGORIES = [
  "Peitoral",
  "Ombros",
  "Tríceps",
  "Bíceps",
  "Dorsal",
  "Posterior",
  "Glúteos",
  "Quadríceps",
  "Adutores / Abdutores",
  "Panturrilha",
  "Abdômen",
  // Exercício composto entra no músculo principal. "Funcional" é só pra corpo
  // inteiro/crossfit (kettlebell, burpee) e "Estabilidade", pra corretivos.
  "Funcional",
  "Estabilidade",
  "Alongamento",
  "Mobilidade",
  "Cardio",
] as const;

export type ExerciseCategory = typeof EXERCISE_CATEGORIES[number];

export const exerciseApi = {
  listAll(token: string, params?: { category?: string; q?: string }) {
    const query = new URLSearchParams();
    if (params?.category) query.set("category", params.category);
    if (params?.q) query.set("q", params.q);
    const suffix = query.toString() ? `?${query}` : "";
    return apiRequest<Exercise[]>(`/exercises${suffix}`, { token });
  },
  // Criação/edição/exclusão de exercício é exclusiva do admin
  // (ver adminExerciseApi abaixo) — o profissional só consulta o catálogo.
  listPrebuilt(params?: { category?: string; q?: string }) {
    const query = new URLSearchParams();
    if (params?.category) query.set("category", params.category);
    if (params?.q) query.set("q", params.q);
    const suffix = query.toString() ? `?${query}` : "";
    return apiRequest<Exercise[]>(`/exercises/prebuilt${suffix}`);
  },
};

export const adminExerciseApi = {
  list(token: string, params?: { category?: string; q?: string }) {
    const query = new URLSearchParams();
    if (params?.category) query.set("category", params.category);
    if (params?.q) query.set("q", params.q);
    const suffix = query.toString() ? `?${query}` : "";
    return apiRequest<Exercise[]>(`/admin/exercises${suffix}`, { token });
  },
  create(token: string, body: {
    name: string;
    category: string;
    description?: string;
    defaultRepetitionsSets?: string;
    defaultRestLabel?: string;
    mediaUrl?: string;
    mediaType?: ExerciseMediaType;
  }) {
    return apiRequest<Exercise>("/admin/exercises", { method: "POST", token, body });
  },
  update(token: string, exerciseId: string, body: {
    name?: string;
    category?: string;
    description?: string;
    defaultRepetitionsSets?: string;
    defaultRestLabel?: string;
    mediaUrl?: string;
    mediaType?: ExerciseMediaType;
  }) {
    return apiRequest<Exercise>(`/admin/exercises/${exerciseId}`, { method: "PATCH", token, body });
  },
  delete(token: string, exerciseId: string) {
    return apiRequest<void>(`/admin/exercises/${exerciseId}`, { method: "DELETE", token });
  },
};

export class ApiError extends Error {
  status: number;
  details?: unknown;

  constructor(status: number, message: string, details?: unknown) {
    super(message);
    this.status = status;
    this.details = details;
  }
}

function resolveApiBaseUrl() {
  const configuredBaseUrl = process.env.EXPO_PUBLIC_API_BASE_URL?.trim();
  if (configuredBaseUrl) {
    if (!__DEV__ && configuredBaseUrl.startsWith("http://")) {
      throw new Error(
        "EXPO_PUBLIC_API_BASE_URL deve usar HTTPS em build de producao."
      );
    }
    return configuredBaseUrl;
  }

  if (!__DEV__) {
    throw new Error(
      "EXPO_PUBLIC_API_BASE_URL e obrigatoria em producao."
    );
  }

  // Android emulator cannot reach localhost of host machine directly.
  if (Platform.OS === "android") {
    return "http://10.0.2.2:3000/api";
  }

  return "http://localhost:3000/api";
}

export const API_BASE_URL = resolveApiBaseUrl();
const API_REQUEST_TIMEOUT_MS = 30000;

function buildNetworkErrorMessage() {
  if (__DEV__) {
    return `Falha de rede. URL: ${API_BASE_URL}`;
  }
  return "Sem conexão com a internet. Verifique sua rede e tente novamente.";
}

function buildTimeoutErrorMessage() {
  if (__DEV__) {
    return `Tempo limite (${Math.round(API_REQUEST_TIMEOUT_MS / 1000)}s). URL: ${API_BASE_URL}`;
  }
  return "A conexão demorou muito. Verifique sua internet e tente novamente.";
}

async function parseResponse(response: Response) {
  const contentType = response.headers.get("content-type") ?? "";
  if (response.status === 204) {
    return undefined;
  }
  if (contentType.includes("application/json")) {
    return response.json();
  }
  return response.text();
}

// Frente 14 (segunda camada, carga real), Lote 12: uma única tentativa de
// fetch — qualquer soluço transitório de rede (troca wifi→4G, elevador,
// sinal fraco) ia direto pra tela sem nenhuma chance de recuperação
// automática. Só GET é retentado: é naturalmente idempotente. Retentar
// POST/PUT/PATCH/DELETE arriscaria duplicar uma operação que na verdade JÁ
// chegou e foi processada pelo servidor, e só a resposta se perdeu no
// caminho de volta.
const NETWORK_RETRY_ATTEMPTS_GET = 2; // + 1 tentativa inicial = 3 no total
const NETWORK_RETRY_BASE_DELAY_MS = 400;

function sleep(ms: number) {
  return new Promise<void>((resolve) => setTimeout(resolve, ms));
}

export async function apiRequest<T = unknown>(
  path: string,
  { method = "GET", token, body }: RequestConfig = {}
) {
  const requestUrl = `${API_BASE_URL}${path}`;
  const maxAttempts = method === "GET" ? NETWORK_RETRY_ATTEMPTS_GET + 1 : 1;
  let response: Response | undefined;

  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), API_REQUEST_TIMEOUT_MS);

    try {
      response = await fetch(requestUrl, {
        method,
        headers: {
          ...(body ? { "Content-Type": "application/json" } : {}),
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
          // Tela "Meus aparelhos conectados": um nome de aparelho legível
          // (mesma fonte já usada pro registro de push, push.ts) em vez de
          // depender só do User-Agent técnico do fetch nativo (curto e
          // pouco informativo tipo "okhttp/4.x"). Inofensivo em endpoints
          // que não criam sessão - só login/registro/refresh o leem.
          ...(Device.deviceName ? { "X-Device-Label": Device.deviceName } : {}),
          // Header de tunelamento do ngrok — só faz sentido em dev local (npm run start:ngrok).
          // Nunca deve ir para builds de produção.
          ...(__DEV__ ? { "ngrok-skip-browser-warning": "true" } : {})
        },
        body: body ? JSON.stringify(body) : undefined,
        signal: controller.signal
      });
      clearTimeout(timeoutId);
      // Achado em teste manual (2026-10-15, via Sentry): um soluço
      // passageiro do banco (PrismaClientUnknownRequestError "Response from
      // the Engine was empty") derrubou GET /users/me/active-engagement com
      // 500 - a requisição em si funcionou (fetch não lançou erro nenhum),
      // só a resposta do servidor veio com falha. O retry acima só cobre
      // falha de REDE (fetch lançando exceção); um 500 passava direto sem
      // nenhuma nova tentativa, mesmo sendo GET (idempotente, já seguro pra
      // repetir pela mesma regra usada no catch abaixo).
      if (response.status >= 500 && method === "GET" && attempt < maxAttempts) {
        await sleep(NETWORK_RETRY_BASE_DELAY_MS * attempt);
        continue;
      }
      break;
    } catch (error) {
      clearTimeout(timeoutId);
      if (attempt < maxAttempts) {
        await sleep(NETWORK_RETRY_BASE_DELAY_MS * attempt);
        continue;
      }
      const timedOut =
        error instanceof Error &&
        (error.name === "AbortError" || /aborted|timeout/i.test(error.message));
      const cause = error instanceof Error ? error.message : "Network request failed";
      throw new ApiError(0, timedOut ? buildTimeoutErrorMessage() : buildNetworkErrorMessage(), {
        cause,
        requestUrl,
        method
      });
    }
  }

  return finalizeResponse<T>(response as Response);
}

// Frente 10 (segunda camada), Lote 3: quando o backend não manda nenhum
// texto amigável (payload vazio, corpo não-JSON, etc.), o fallback caía
// pra "HTTP 500" cru na tela do usuário final - sem contexto nem ação
// possível. As mensagens específicas por status (429/502/503/504 abaixo)
// continuam tratadas à parte.
function buildGenericHttpErrorMessage(status: number) {
  const friendly = (() => {
    if (status >= 500) return "Erro interno do servidor. Tente novamente em instantes.";
    if (status === 404) return "Recurso não encontrado.";
    if (status === 403) return "Você não tem permissão para fazer isso.";
    if (status === 401) return "Sessão expirada. Faça login novamente.";
    return "Não foi possível concluir a ação. Tente novamente.";
  })();
  return __DEV__ ? `${friendly} (HTTP ${status})` : friendly;
}

// Extraída de finalizeResponse pra ser reaproveitada por apiUploadRequest
// (que não usa fetch/Response — ver Frente 11, Lote 2 abaixo), sem duplicar
// a lógica de montar a mensagem de erro.
function buildErrorMessage(
  payload: unknown,
  status: number,
  getHeader: (name: string) => string | null
): string {
  let message: string;
  if (typeof payload === "string" && payload.trim()) {
    message = payload;
  } else if (payload && typeof payload === "object") {
    const p = payload as Record<string, unknown>;
    if (Array.isArray(p.errors) && p.errors.length > 0) {
      message = (p.errors as Array<{ message?: string }>)
        .map((e) => e.message)
        .filter(Boolean)
        .join(", ") || buildGenericHttpErrorMessage(status);
    } else {
      message = (p.message as string | undefined) ?? (p.error as string | undefined) ?? (p.detail as string | undefined) ?? buildGenericHttpErrorMessage(status);
    }
  } else {
    message = buildGenericHttpErrorMessage(status);
  }
  if (status === 429) {
    const retryAfter = getHeader("Retry-After");
    const wait = retryAfter ? parseInt(retryAfter, 10) : 60;
    message = `Muitas requisições. Aguarde ${wait}s e tente novamente.`;
  } else if (status === 503 || status === 502 || status === 504) {
    message = (payload as Record<string, unknown> | null)?.message as string | undefined
      ?? "Serviço temporariamente indisponível. Tente novamente em alguns minutos.";
  }
  return message;
}

async function finalizeResponse<T>(response: Response): Promise<T> {
  const payload = await parseResponse(response);
  if (!response.ok) {
    const message = buildErrorMessage(payload, response.status, (name) => response.headers.get(name));
    throw new ApiError(response.status, message, payload);
  }
  return payload as T;
}

// Frente 11 (engenharia mobile), Lote 2: uploads de mídia (foto de perfil,
// vídeo de apresentação de até 40MB, documento de CREF) usavam o mesmo
// timeout fixo de 30s de uma chamada JSON pequena — em conexão 3G/4G fraca,
// um arquivo grande estoura os 30s de forma sistemática, não excepcional.
// Timeout agora é proporcional ao tamanho real do arquivo (quando o
// chamador informa), com piso de 30s pra uploads pequenos/desconhecidos.
const UPLOAD_MIN_TIMEOUT_MS = 30000;
// Throughput mínimo assumido pra dimensionar o timeout: uma conexão móvel
// ruim mas real (~1.2Mbps), não a melhor nem a pior possível. + 20s de
// margem fixa pra latência de conexão/handshake, à parte da transferência.
const UPLOAD_ASSUMED_MIN_KBPS = 150;
const UPLOAD_TIMEOUT_FIXED_OVERHEAD_MS = 20000;

function computeUploadTimeoutMs(fileSizeBytes?: number): number {
  if (!fileSizeBytes || fileSizeBytes <= 0) return UPLOAD_MIN_TIMEOUT_MS;
  const transferMs = (fileSizeBytes / 1024 / UPLOAD_ASSUMED_MIN_KBPS) * 1000;
  return Math.max(UPLOAD_MIN_TIMEOUT_MS, Math.ceil(transferMs) + UPLOAD_TIMEOUT_FIXED_OVERHEAD_MS);
}

type UploadRequestConfig = {
  token?: string;
  formData: FormData;
  // Tamanho do arquivo em bytes, quando o chamador já sabe (ex: ImagePicker/
  // DocumentPicker devolvem isso) — usado só pra dimensionar o timeout.
  fileSizeBytes?: number;
  // Progresso real de envio (0 a 1) — só possível com XMLHttpRequest;
  // fetch não expõe evento de progresso de upload.
  onProgress?: (fraction: number) => void;
};

// Multipart uploads: no Content-Type header aqui de propósito — o RN seta
// "multipart/form-data; boundary=..." sozinho a partir do corpo FormData.
// Usa XMLHttpRequest (não fetch) pelo único motivo de precisar do evento
// de progresso de upload, que fetch não oferece em nenhuma plataforma.
export function apiUploadRequest<T = unknown>(
  path: string,
  { token, formData, fileSizeBytes, onProgress }: UploadRequestConfig
): Promise<T> {
  const requestUrl = `${API_BASE_URL}${path}`;
  const timeoutMs = computeUploadTimeoutMs(fileSizeBytes);

  return new Promise<T>((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    xhr.open("POST", requestUrl);
    xhr.timeout = timeoutMs;
    xhr.responseType = "text";
    if (token) xhr.setRequestHeader("Authorization", `Bearer ${token}`);
    if (__DEV__) xhr.setRequestHeader("ngrok-skip-browser-warning", "true");

    if (onProgress) {
      xhr.upload.onprogress = (event) => {
        if (event.lengthComputable && event.total > 0) {
          onProgress(event.loaded / event.total);
        }
      };
    }

    xhr.onload = () => {
      const contentType = xhr.getResponseHeader("content-type") ?? "";
      let payload: unknown = xhr.responseText;
      if (contentType.includes("application/json") && xhr.responseText) {
        try {
          payload = JSON.parse(xhr.responseText);
        } catch {
          // corpo não é JSON válido apesar do header — mantém texto cru
        }
      }
      const ok = xhr.status >= 200 && xhr.status < 300;
      if (!ok) {
        const message = buildErrorMessage(payload, xhr.status, (name) => xhr.getResponseHeader(name));
        reject(new ApiError(xhr.status, message, payload));
        return;
      }
      resolve((xhr.status === 204 ? undefined : payload) as T);
    };

    xhr.ontimeout = () => {
      reject(new ApiError(0, buildTimeoutErrorMessage(), { requestUrl, method: "POST", timeoutMs }));
    };

    xhr.onerror = () => {
      reject(new ApiError(0, buildNetworkErrorMessage(), { requestUrl, method: "POST" }));
    };

    xhr.send(formData);
  });
}

export const authApi = {
  register(input: {
    name: string;
    apelido?: string;
    email: string;
    password: string;
    phone: string;
    role?: "CLIENT" | "PROVIDER";
    termsVersion: string;
    consentAccepted: true;
  }) {
    return apiRequest<AuthResponse>("/auth/register", { method: "POST", body: input });
  },
  login(input: { email: string; password: string }) {
    return apiRequest<AuthLoginResponse>("/auth/login", { method: "POST", body: input });
  },
  refresh(refreshToken: string) {
    return apiRequest<AuthResponse>("/auth/refresh", {
      method: "POST",
      body: { refreshToken }
    });
  },
  logout(refreshToken: string) {
    return apiRequest<void>("/auth/logout", {
      method: "POST",
      body: { refreshToken }
    });
  },
  forgotPassword(input: { channel: ForgotPasswordChannel; email?: string; phone?: string }) {
    return apiRequest<ForgotPasswordResponse>("/auth/forgot-password", {
      method: "POST",
      body: input
    });
  },
  resetPassword(input: { token: string; newPassword: string }) {
    return apiRequest<void>("/auth/reset-password", {
      method: "POST",
      body: input
    });
  },
  resendVerificationEmail(token: string) {
    return apiRequest<{ message: string }>("/auth/resend-verification", {
      method: "POST",
      token
    });
  },
  loginWithTwoFactor(input: { challengeToken: string; code: string }) {
    return apiRequest<AuthResponse>("/auth/2fa/verify", {
      method: "POST",
      body: input
    });
  },
  loginWithBackupCode(input: { challengeToken: string; backupCode: string }) {
    return apiRequest<AuthResponse>("/auth/2fa/verify", {
      method: "POST",
      body: input
    });
  },
  setupTwoFactor(token: string) {
    return apiRequest<{ manualEntryKey: string; qrCodeDataUrl: string }>("/auth/2fa/setup", {
      method: "POST",
      token
    });
  },
  confirmTwoFactor(token: string, code: string) {
    return apiRequest<{ message: string; backupCodes: string[] }>("/auth/2fa/confirm", {
      method: "POST",
      token,
      body: { code }
    });
  },
  disableTwoFactor(token: string, password: string, code: string) {
    return apiRequest<{ message: string }>("/auth/2fa", {
      method: "DELETE",
      token,
      body: { password, code }
    });
  }
};

export type UploadFolder =
  | "profile-photos"
  | "presentation-videos"
  | "presentation-video-thumbnails"
  | "feed-photos"
  | "cref-documents"
  | "exercise-media";

export type UploadFile = {
  uri: string;
  mimeType: string;
  fileName?: string;
  // Frente 11 (engenharia mobile), Lote 2: usado só pra dimensionar o
  // timeout do upload (ver computeUploadTimeoutMs) — ImagePicker/
  // DocumentPicker já devolvem isso no resultado da seleção.
  fileSizeBytes?: number;
};

export const uploadsApi = {
  async uploadMedia(
    token: string,
    file: UploadFile,
    folder: UploadFolder,
    onProgress?: (fraction: number) => void
  ) {
    const formData = new FormData();
    formData.append("folder", folder);
    const fileName = file.fileName ?? `upload-${Date.now()}`;
    // Sempre um arquivo de verdade (file://...): data URIs convertidos em
    // Blob perdiam o Content-Type no React Native e o servidor recusava o
    // upload — quem tiver um data URI grava em cache antes (ver
    // utils/feedSelfieShare.ts).
    formData.append("file", {
      uri: file.uri,
      name: fileName,
      type: file.mimeType
    } as unknown as Blob);
    return apiUploadRequest<{ url: string; mimeType: string; sizeBytes: number }>("/uploads/media", {
      token,
      formData,
      fileSizeBytes: file.fileSizeBytes,
      onProgress
    });
  }
};

export const userApi = {
  me(token: string) {
    return apiRequest<AuthUser>("/users/me", { token });
  },
  // Bloco 3 (exclusividade de marketplace).
  myActiveEngagement(token: string) {
    return apiRequest<ActiveEngagementSummary>("/users/me/active-engagement", { token });
  },
  switchOrAddOffer(
    token: string,
    body: {
      newOfferId: string;
      paymentMethod: ConsultancyPaymentMethod;
      acknowledgedImmediateExecution?: boolean;
      categoryId?: string;
      weeklySchedule?: Array<{ weekday: number; time: string }>;
      sessionLocation?: string;
      clientLatitude?: number;
      clientLongitude?: number;
    }
  ) {
    return apiRequest<{ id: string }>("/users/me/active-engagement/switch", { method: "POST", token, body });
  },
  // Épico de Frentes, Frente 11, Lote 2: /me/consent nunca era chamado
  // pelo app - endpoint morto. termsVersion continua obrigatório no corpo
  // por compatibilidade, mas o servidor sempre grava a versão canônica
  // dele mesmo (ignora o valor enviado).
  recordConsent(token: string) {
    return apiRequest<{ id: string; termsAcceptedAt: string; privacyPolicyAcceptedAt: string; termsVersion: string }>(
      "/users/me/consent",
      { method: "POST", token, body: { termsVersion: TERMS_VERSION } }
    );
  },
  updateMe(token: string, input: { name?: string; apelido?: string; phone?: string; photoUrl?: string }) {
    // Nota: email foi removido — mudança de email requer endpoint dedicado no futuro
    return apiRequest<AuthUser>("/users/me", { method: "PATCH", token, body: input });
  },
  myAnamnesis(token: string) {
    return apiRequest<ClientAnamnesisProfile>("/users/me/anamnesis", { token });
  },
  myDisputes(token: string) {
    return apiRequest<MyDisputeCase[]>("/users/me/disputes", { token });
  },
  upsertMyAnamnesis(
    token: string,
    input: {
      status?: "DRAFT" | "COMPLETED";
      answers?: AnamnesisAnswers;
    }
  ) {
    return apiRequest<ClientAnamnesisProfile>("/users/me/anamnesis", {
      method: "PUT",
      token,
      body: input
    });
  },
  changePassword(
    token: string,
    input: {
      currentPassword: string;
      newPassword: string;
      confirmNewPassword: string;
    }
  ) {
    return apiRequest<{ success: boolean }>("/users/me/security/password", {
      method: "POST",
      token,
      body: input
    });
  },
  getRecoveryEmail(token: string) {
    return apiRequest<SecurityRecoveryEmailResponse>("/users/me/security/recovery-email", {
      token
    });
  },
  upsertRecoveryEmail(token: string, recoveryEmail: string, password: string) {
    return apiRequest<SecurityRecoveryEmailResponse>("/users/me/security/recovery-email", {
      method: "PUT",
      token,
      body: { recoveryEmail, password }
    });
  },
  listMySessions(token: string) {
    return apiRequest<ConnectedSession[]>("/users/me/security/sessions", { token });
  },
  revokeMySession(token: string, sessionId: string) {
    return apiRequest<void>(`/users/me/security/sessions/${sessionId}`, {
      method: "DELETE",
      token
    });
  },
  sendSupportMessage(
    token: string,
    input: {
      subject?: string;
      message: string;
    }
  ) {
    return apiRequest<{ ticketId: string; delivered: boolean; queued?: boolean }>("/users/me/support-message", {
      method: "POST",
      token,
      body: input
    });
  },
  // Épico de Frentes, Frente 10, Lote 2: usuário não tinha como ler a
  // resposta do suporte dentro do app.
  listMySupportTickets(token: string) {
    return apiRequest<MySupportTicket[]>("/users/me/support-tickets", { token });
  },
  deleteMe(token: string, password: string) {
    return apiRequest<void>("/users/me", { method: "DELETE", token, body: { password } });
  },
  exportMyDataSpreadsheet(token: string, password: string) {
    return apiRequest<{ filename: string; mimeType: string; base64: string }>("/users/me/data-export/spreadsheet", { method: "POST", token, body: { password } });
  },
};

export const adminApi = {
  dashboardOverview(
    token: string,
    params?: {
      month?: number;
      year?: number;
    }
  ) {
    const query = new URLSearchParams();
    if (typeof params?.month === "number") query.set("month", String(params.month));
    if (typeof params?.year === "number") query.set("year", String(params.year));
    const suffix = query.toString() ? `?${query}` : "";
    return apiRequest<AdminDashboardOverview>(`/admin/dashboard/overview${suffix}`, { token });
  },
  listCrefRequests(
    token: string,
    params?: {
      status?: "PENDING" | "IN_REVIEW" | "APPROVED" | "REJECTED";
      take?: number;
      offset?: number;
    }
  ) {
    const query = new URLSearchParams();
    if (params?.status) query.set("status", params.status);
    if (typeof params?.take === "number") query.set("take", String(params.take));
    if (typeof params?.offset === "number") query.set("offset", String(params.offset));
    const suffix = query.toString() ? `?${query}` : "";
    return apiRequest<AdminCrefQueuePage>(`/admin/cref/requests${suffix}`, { token });
  },
  reviewCref(
    token: string,
    providerId: string,
    input: {
      decision: "APPROVE" | "REJECT";
      justification?: string;
    }
  ) {
    return apiRequest<ProviderCredentials>(`/admin/cref/requests/${providerId}`, {
      method: "PATCH",
      token,
      body: input
    });
  },
  // Épico de Frentes, Frente 10, Lote 4: ganha skip (paginação real) e q
  // (busca por nome/e-mail do usuário) - antes o take fixo (máx 200) sem
  // skip deixava os tickets mais antigos permanentemente inalcançáveis.
  listSupportTickets(
    token: string,
    params?: {
      status?: "OPEN" | "ANSWERED";
      take?: number;
      skip?: number;
      q?: string;
    }
  ) {
    const query = new URLSearchParams();
    if (params?.status) query.set("status", params.status);
    if (typeof params?.take === "number") query.set("take", String(params.take));
    if (typeof params?.skip === "number") query.set("skip", String(params.skip));
    if (params?.q) query.set("q", params.q);
    const suffix = query.toString() ? `?${query}` : "";
    return apiRequest<{ items: AdminSupportTicket[]; total: number }>(`/admin/support/tickets${suffix}`, { token });
  },
  getSupportTicketDetail(token: string, ticketId: string) {
    return apiRequest<{
      id: string;
      subject: string | null;
      message: string;
      status: "OPEN" | "ANSWERED";
      adminResponse: string | null;
      respondedAt: string | null;
      parentTicketId: string | null;
      createdAt: string;
      updatedAt: string;
      user: { id: string; name: string; email: string; role: UserRole; suspendedAt: string | null };
      respondedBy: { id: string; name: string; email: string } | null;
      parentTicket: { id: string; subject: string | null; adminResponse: string | null; respondedAt: string | null } | null;
      childTickets: Array<{ id: string; subject: string | null; status: "OPEN" | "ANSWERED"; createdAt: string }>;
    }>(`/admin/support/tickets/${ticketId}`, { token });
  },
  replySupportTicket(token: string, ticketId: string, responseMessage: string) {
    return apiRequest<AdminSupportTicket>(`/admin/support/tickets/${ticketId}/respond`, {
      method: "PATCH",
      token,
      body: { responseMessage }
    });
  },
  // Épico de Frentes, Frente 10, Lote 1: fila unificada de moderação de
  // denúncias (post, chat de agendamento, chat de consultoria).
  listReports(
    token: string,
    params?: { status?: "PENDING" | "DISMISSED" | "ACTIONED"; take?: number; skip?: number }
  ) {
    const query = new URLSearchParams();
    if (params?.status) query.set("status", params.status);
    if (typeof params?.take === "number") query.set("take", String(params.take));
    if (typeof params?.skip === "number") query.set("skip", String(params.skip));
    const suffix = query.toString() ? `?${query}` : "";
    return apiRequest<{ items: AdminReport[]; total: number }>(`/admin/reports${suffix}`, { token });
  },
  dismissReport(token: string, type: AdminReportType, reportId: string) {
    return apiRequest<void>(`/admin/reports/${type}/${reportId}/dismiss`, { method: "PATCH", token });
  },
  hideReportedContent(token: string, type: AdminReportType, reportId: string) {
    return apiRequest<void>(`/admin/reports/${type}/${reportId}/hide-content`, { method: "PATCH", token });
  },
  unhideReportedContent(token: string, type: AdminReportType, reportId: string) {
    return apiRequest<void>(`/admin/reports/${type}/${reportId}/unhide-content`, { method: "PATCH", token });
  },
  listChatAuditSessions(
    token: string,
    params?: {
      clientEmail?: string;
      providerEmail?: string;
      startedFrom?: string;
      startedTo?: string;
      take?: number;
      cursor?: string;
    }
  ) {
    const query = new URLSearchParams();
    if (params?.clientEmail) query.set("clientEmail", params.clientEmail);
    if (params?.providerEmail) query.set("providerEmail", params.providerEmail);
    if (params?.startedFrom) query.set("startedFrom", params.startedFrom);
    if (params?.startedTo) query.set("startedTo", params.startedTo);
    if (typeof params?.take === "number") query.set("take", String(params.take));
    if (params?.cursor) query.set("cursor", params.cursor);
    const suffix = query.toString() ? `?${query}` : "";
    return apiRequest<AdminChatAuditSessionListResponse>(`/admin/chat-audit/sessions${suffix}`, { token });
  },
  getChatAuditSessionMessages(
    token: string,
    bookingId: string,
    params?: {
      take?: number;
      cursor?: string;
    }
  ) {
    const query = new URLSearchParams();
    if (typeof params?.take === "number") query.set("take", String(params.take));
    if (params?.cursor) query.set("cursor", params.cursor);
    const suffix = query.toString() ? `?${query}` : "";
    return apiRequest<AdminChatAuditSessionMessagesResponse>(
      `/admin/chat-audit/sessions/${bookingId}/messages${suffix}`,
      { token }
    );
  },
  lookupCref(token: string, providerDocument: string) {
    return apiRequest<AdminLookupCrefResult>(
      `/admin/lookup/cref?providerDocument=${encodeURIComponent(providerDocument)}`,
      { token }
    );
  },
  lookupChats(token: string, providerDocument: string, clientDocument: string) {
    return apiRequest<AdminLookupChatsResult>(
      `/admin/lookup/chats?providerDocument=${encodeURIComponent(providerDocument)}&clientDocument=${encodeURIComponent(clientDocument)}`,
      { token }
    );
  },
  lookupBookings(token: string, providerDocument: string, clientDocument: string, date?: string) {
    const q = new URLSearchParams({ providerDocument, clientDocument });
    if (date) q.set("date", date);
    return apiRequest<AdminLookupBookingsResult>(`/admin/lookup/bookings?${q}`, { token });
  },
  lookupBookingDetail(token: string, bookingId: string) {
    return apiRequest<AdminLookupBookingDetail>(`/admin/lookup/bookings/${bookingId}`, { token });
  },
  listDisputeCases(token: string, params?: { status?: "OPEN" | "RESOLVED"; skip?: number; take?: number }) {
    const query = new URLSearchParams();
    if (params?.status) query.set("status", params.status);
    if (params?.skip) query.set("skip", String(params.skip));
    if (params?.take) query.set("take", String(params.take));
    const suffix = query.toString() ? `?${query}` : "";
    return apiRequest<{ items: AdminDisputeCaseListItem[]; hasMore: boolean }>(`/admin/disputes${suffix}`, { token });
  },
  getDisputeCaseDetail(token: string, caseId: string) {
    return apiRequest<AdminDisputeCaseDetail>(`/admin/disputes/${caseId}`, { token });
  },
  resolveDisputeCase(
    token: string,
    caseId: string,
    input: {
      resolution: "REFUNDED" | "DENIED" | "RETRY_CAPTURE";
      amountCents?: number;
      note: string;
      chargeClientDebtCents?: number;
    }
  ) {
    return apiRequest<AdminDisputeCaseListItem>(`/admin/disputes/${caseId}/resolve`, {
      method: "POST",
      token,
      body: input
    });
  },
  suspendUser(token: string, userId: string, reason: string) {
    return apiRequest<AdminSuspendedUser>(`/admin/users/${userId}/suspend`, {
      method: "POST",
      token,
      body: { reason }
    });
  },
  reactivateUser(token: string, userId: string) {
    return apiRequest<AdminSuspendedUser>(`/admin/users/${userId}/reactivate`, {
      method: "POST",
      token
    });
  },
  setLegalHold(token: string, userId: string, until: string, reason: string) {
    return apiRequest<AdminLegalHoldResult>(`/admin/users/${userId}/legal-hold`, {
      method: "POST",
      token,
      body: { until, reason }
    });
  },
  clearLegalHold(token: string, userId: string) {
    return apiRequest<AdminLegalHoldResult>(`/admin/users/${userId}/legal-hold`, {
      method: "DELETE",
      token
    });
  },
  exportUserData(token: string, userId: string) {
    return apiRequest<Record<string, unknown>>(`/admin/users/${userId}/export-data`, {
      method: "POST",
      token
    });
  },
  listDataRetentionRuns(token: string, take?: number) {
    const query = new URLSearchParams();
    if (take) query.set("take", String(take));
    const suffix = query.toString() ? `?${query}` : "";
    return apiRequest<AdminDataRetentionRun[]>(`/admin/data-retention/runs${suffix}`, { token });
  },
  runDataRetention(token: string, params: { dryRun: boolean }) {
    return apiRequest<AdminDataRetentionRun>(`/admin/data-retention/run`, {
      method: "POST",
      token,
      body: params
    });
  },
  // Épico de Frentes, Frente 10, Lote 4: take fixo (30) sem paginação real
  // e sem filtro por role/suspensão - resultado além dos 30 primeiros
  // ficava inalcançável.
  searchUsers(
    token: string,
    q: string,
    params?: { page?: number; limit?: number; role?: "CLIENT" | "PROVIDER" | "ADMIN"; suspended?: boolean }
  ) {
    const query = new URLSearchParams({ q });
    if (params?.page) query.set("page", String(params.page));
    if (params?.limit) query.set("limit", String(params.limit));
    if (params?.role) query.set("role", params.role);
    if (typeof params?.suspended === "boolean") query.set("suspended", String(params.suspended));
    return apiRequest<{ items: AdminUserSearchResult[]; total: number; page: number; totalPages: number }>(
      `/admin/users/search?${query}`,
      { token }
    );
  },
  getUserDetail(token: string, userId: string) {
    return apiRequest<AdminUserDetail>(`/admin/users/${userId}`, { token });
  },
  // Épico de Frentes, Frente 10, Lote 4: rota existe desde a Frente 3 mas
  // nunca ganhou tela no mobile - só era acessível via chamada HTTP direta.
  changeUserRole(token: string, userId: string, role: "CLIENT" | "PROVIDER", reason: string) {
    return apiRequest<{ id: string; name: string; email: string; role: UserRole }>(`/admin/users/${userId}/role`, {
      method: "PATCH",
      token,
      body: { role, reason }
    });
  },
  listDebts(token: string, params?: { status?: DebtRecordStatus; skip?: number; take?: number }) {
    const query = new URLSearchParams();
    if (params?.status) query.set("status", params.status);
    if (params?.skip) query.set("skip", String(params.skip));
    if (params?.take) query.set("take", String(params.take));
    const suffix = query.toString() ? `?${query}` : "";
    return apiRequest<{ items: AdminDebtRecord[]; hasMore: boolean }>(`/admin/debts${suffix}`, { token });
  },
  writeOffDebt(token: string, debtId: string, reason: string) {
    return apiRequest<AdminDebtRecord>(`/admin/debts/${debtId}/write-off`, {
      method: "POST",
      token,
      body: { reason }
    });
  },
  listNoShowReports(token: string, minStrikes?: number) {
    const query = new URLSearchParams();
    if (minStrikes) query.set("minStrikes", String(minStrikes));
    const suffix = query.toString() ? `?${query}` : "";
    return apiRequest<AdminNoShowReport[]>(`/admin/no-show-reports${suffix}`, { token });
  },
  listWaitlistSignups(token: string, params?: { audience?: "CLIENT" | "PROFESSIONAL"; q?: string; skip?: number; take?: number }) {
    const query = new URLSearchParams();
    if (params?.audience) query.set("audience", params.audience);
    if (params?.q) query.set("q", params.q);
    if (params?.skip) query.set("skip", String(params.skip));
    if (params?.take) query.set("take", String(params.take));
    const suffix = query.toString() ? `?${query}` : "";
    return apiRequest<{ items: AdminWaitlistSignup[]; total: number }>(`/admin/waitlist-signups${suffix}`, { token });
  }
};

export type AdminNoShowReport = {
  id: string;
  bookingId: string;
  createdAt: string;
  reportedUser: { id: string; name: string; email: string; role: "CLIENT" | "PROVIDER"; noShowStrikes: number };
  reportedByUser: { id: string; name: string; email: string };
};

export type AdminDebtRecord = {
  id: string;
  debtorType: "CLIENT" | "PROVIDER";
  amountCents: number;
  reason: string;
  status: DebtRecordStatus;
  paidAt: string | null;
  createdAt: string;
  disputeCase: { id: string; type: AdminDisputeCaseType } | null;
  client: { id: string; name: string; email: string } | null;
  provider: { id: string; displayName: string; user: { email: string } } | null;
};

export type AdminWaitlistSignup = {
  id: string;
  email: string;
  name: string | null;
  audience: "CLIENT" | "PROFESSIONAL";
  whatsapp: string | null;
  city: string | null;
  utmSource: string | null;
  createdAt: string;
};

export type AdminSuspendedUser = {
  id: string;
  name: string;
  email: string;
  suspendedAt: string | null;
  suspensionReason: string | null;
};

export type AdminUserSearchResult = {
  id: string;
  name: string;
  email: string;
  role: "CLIENT" | "PROVIDER" | "ADMIN";
  suspendedAt: string | null;
  createdAt: string;
  isProvider: boolean;
};

export type AdminUserDetailDebt = {
  id: string;
  amountCents: number;
  reason: string;
  status: DebtRecordStatus;
  createdAt: string;
};

export type AdminUserDetailDispute = {
  id: string;
  type: string;
  status: "OPEN" | "RESOLVED";
  amountCents: number;
  createdAt: string;
};

export type AdminUserFinancialTransaction = {
  id: string;
  type: "PRESENTIAL" | "CONSULTANCY" | "PRESENTIAL_PACKAGE" | "CONSULTANCY_RENEWAL";
  bookingId: string | null;
  amountCents: number;
  providerAmountCents: number;
  platformFeeCents: number;
  refundedAmountCents: number;
  method: string;
  status: string;
  capturedAt: string | null;
  scheduledAt: string | null;
};

export type AdminUserFinancialSummary = {
  pendingCents: number;
  availableCents: number;
  grossCents: number;
  platformFeeCents: number;
  refundedCents: number;
  payments: AdminUserFinancialTransaction[];
};

export type AdminUserDetail = {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  role: "CLIENT" | "PROVIDER" | "ADMIN";
  suspendedAt: string | null;
  suspensionReason: string | null;
  noShowStrikes: number;
  createdAt: string;
  legalHoldUntil: string | null;
  legalHoldReason: string | null;
  emailVerifiedAt: string | null;
  twoFactorEnabled: boolean;
  provider: {
    id: string;
    displayName: string;
    crefValidationStatus: string;
    mpConnected: boolean;
  } | null;
  clientDebts: AdminUserDetailDebt[];
  clientDisputes: AdminUserDetailDispute[];
  providerDebts: AdminUserDetailDebt[];
  providerDisputes: AdminUserDetailDispute[];
  providerFinancialSummary: AdminUserFinancialSummary | null;
  supportTicketsCount: number;
  reportsFiledCount: number;
  reportsAgainstCount: number;
  recentModerationHistory: Array<{
    id: string;
    action: string;
    metadata: Record<string, unknown> | null;
    createdAt: string;
    admin: { id: string; name: string; email: string };
  }>;
};

export type AdminLegalHoldResult = {
  id: string;
  name: string;
  email: string;
  legalHoldUntil: string | null;
  legalHoldReason: string | null;
};

export type AdminDataRetentionRun = {
  id: string;
  dryRun: boolean;
  // Frente 13 (segunda camada), Lote 5: "PARTIAL_FAILURE" — uma ou mais
  // regras individuais falharam sem travar a execução inteira.
  status: "SUCCESS" | "PARTIAL_FAILURE" | "FAILED";
  triggeredBy: string;
  startedAt: string;
  finishedAt: string | null;
  durationMs: number | null;
  errorMessage: string | null;
  summary: unknown;
  createdAt: string;
};

export type AdminDisputeCaseType =
  | "NO_SHOW_CONTESTED"
  | "CHARGEBACK"
  | "REFUND_FAILED"
  | "DELIVERY_CONTESTED"
  | "AUTO_CAPTURE_CONTESTED"
  | "CAPTURE_FAILED"
  | "CONFIRMATION_DEADLOCK";
export type AdminDisputeCaseStatus = "OPEN" | "RESOLVED";
export type AdminDisputeCaseResolution = "REFUNDED" | "DENIED" | "CAPTURED";

export type MyDisputeCase = {
  id: string;
  type: AdminDisputeCaseType;
  status: AdminDisputeCaseStatus;
  amountCents: number;
  resolution: AdminDisputeCaseResolution | null;
  resolvedAmountCents: number | null;
  resolutionNote: string | null;
  createdAt: string;
  resolvedAt: string | null;
  clientId: string;
  client: { id: string; name: string };
  provider: { id: string; displayName: string; userId: string };
};

export type AdminDisputeCaseListItem = {
  id: string;
  type: AdminDisputeCaseType;
  status: AdminDisputeCaseStatus;
  amountCents: number;
  resolution: AdminDisputeCaseResolution | null;
  resolvedAmountCents: number | null;
  createdAt: string;
  resolvedAt: string | null;
  client: { id: string; name: string; email: string };
  provider: { id: string; displayName: string; user: { email: string } };
};

export type AdminDisputeCaseDetail = AdminDisputeCaseListItem & {
  contextNote: string | null;
  resolutionNote: string | null;
  resolvedByAdmin: { id: string; name: string } | null;
  client: { id: string; name: string; email: string; suspendedAt: string | null };
  provider: {
    id: string;
    displayName: string;
    user: { id: string; name: string; email: string; suspendedAt: string | null };
  };
  booking: {
    id: string;
    scheduledAt: string;
    sessionLocation: string | null;
    status: string;
    priceCents: number;
    currency: string;
    attendanceCodeValidatedAt: string | null;
    immediateExecutionAcknowledgedAt: string | null;
    category: { name: string } | null;
    completionEvidences: Array<{
      id: string;
      userId: string;
      mimeType: string;
      storageKey: string | null;
      imageBase64: string | null;
      capturedAt: string;
    }>;
    chatMessages: Array<{
      id: string;
      senderId: string | null;
      isSystem: boolean;
      content: string;
      createdAt: string;
    }>;
  } | null;
  consultancyContract: {
    id: string;
    status: string;
    paymentAmountCents: number;
    paymentCapturedAt: string | null;
    offer: { title: string } | null;
  } | null;
  presentialPackage: {
    id: string;
    status: string;
    cycleAmountCents: number;
    mode: string;
    offer: { title: string } | null;
  } | null;
  presentialPackageCycle: {
    id: string;
    cycleIndex: number;
    amountCents: number;
    capturedAt: string;
    periodStart: string;
    periodEnd: string;
  } | null;
  noShowReport: {
    id: string;
    status: string;
    reportReason: string | null;
    contestReason: string | null;
    contestDeadlineAt: string;
    contestedAt: string | null;
    reportedUserId: string;
    reportedByUserId: string;
  } | null;
  trainingPlan: {
    id: string;
    title: string;
    description: string | null;
    createdAt: string;
    isActive: boolean;
    exercises: Array<{
      id: string;
      name: string;
      repetitionsSets: string;
      load: string;
      restSeconds: number | null;
      demoVideoUrl: string | null;
      exercise: { mediaUrl: string | null; mediaType: string | null } | null;
    }>;
  } | null;
};

export const categoriesApi = {
  list() {
    return apiRequest<Category[]>("/categories");
  }
};

export type StudentAnamnesisResponse = {
  status: "NONE" | "DRAFT" | "COMPLETED";
  answers: Record<string, unknown> | null;
  completedAt?: string | null;
  updatedAt?: string | null;
  client?: { id: string; name: string; email?: string; phone?: string | null } | null;
};

export type ProviderTimelineBooking = {
  id: string;
  status: "PENDING" | "CONFIRMED";
  scheduledAt: string;
  client: { id: string; name: string; photoUrl?: string | null };
  category?: { name: string };
};

export type ProviderTimelineStudent = {
  id: string;
  name: string;
  photoUrl?: string | null;
};

export type ProviderTimelineResponse = {
  upcomingNow: ProviderTimelineBooking[];
  today: ProviderTimelineBooking[];
  recentNew: ProviderTimelineBooking[];
  studentsWithIncompleteAnamnesis: ProviderTimelineStudent[];
  generatedAt: string;
};

export type TrainingObjective =
  | "EMAGRECIMENTO"
  | "HIPERTROFIA"
  | "CONDICIONAMENTO_FISICO"
  | "REABILITACAO"
  | "PERFORMANCE_ESPORTIVA"
  | "SAUDE_GERAL";

export const providersApi = {
  list(params?: {
    categoryId?: string;
    q?: string;
    objective?: TrainingObjective;
    minRating?: number;
    lat?: number;
    lng?: number;
    maxDistanceKm?: number;
    serviceMode?: ProviderServiceMode;
    onlineConsultancyOnly?: boolean;
    sortBy?: "rating" | "distance";
    take?: number;
    offset?: number;
  }) {
    const query = new URLSearchParams();
    if (params?.categoryId) query.set("categoryId", params.categoryId);
    if (params?.q) query.set("q", params.q);
    if (params?.objective) query.set("objective", params.objective);
    if (typeof params?.minRating === "number") query.set("minRating", String(params.minRating));
    if (typeof params?.lat === "number") query.set("lat", String(params.lat));
    if (typeof params?.lng === "number") query.set("lng", String(params.lng));
    if (typeof params?.maxDistanceKm === "number") query.set("maxDistanceKm", String(params.maxDistanceKm));
    if (params?.serviceMode) query.set("serviceMode", params.serviceMode);
    if (params?.onlineConsultancyOnly) query.set("onlineConsultancyOnly", "true");
    if (params?.sortBy) query.set("sortBy", params.sortBy);
    if (typeof params?.take === "number") query.set("take", String(params.take));
    if (typeof params?.offset === "number") query.set("offset", String(params.offset));
    const suffix = query.toString() ? `?${query}` : "";
    return apiRequest<ProviderSummary[]>(`/providers${suffix}`);
  },
  detail(providerId: string) {
    return apiRequest<ProviderDetail>(`/providers/${providerId}`);
  },
  schedulePreview(
    providerId: string,
    params?: {
      startDate?: string;
      days?: number;
    }
  ) {
    const query = new URLSearchParams();
    if (params?.startDate) query.set("startDate", params.startDate);
    if (typeof params?.days === "number") query.set("days", String(params.days));
    const suffix = query.toString() ? `?${query}` : "";
    return apiRequest<ProviderSchedulePreview>(`/providers/${providerId}/schedule-preview${suffix}`);
  },
  createProfile(
    token: string,
    body: {
      displayName: string;
      bio: string;
      photoUrl?: string;
      presentationVideoUrl?: string;
      presentationVideoThumbUrl?: string;
      experienceYears: number;
      priceCents: number;
      serviceRadiusKm?: number;
      latitude?: number;
      longitude?: number;
      serviceMode?: ProviderServiceMode;
      fixedLocations?: Array<{
        id?: string;
        name: string;
        address?: string;
        latitude?: number;
        longitude?: number;
        radiusKm?: number;
      }>;
      excludedLocations?: string[];
      categoryIds?: string[];
      specialties?: string[];
    }
  ) {
    return apiRequest<unknown>("/providers/profile", { method: "POST", token, body });
  },
  updateProfile(
    token: string,
    body: Partial<{
      displayName: string;
      bio: string;
      photoUrl: string;
      presentationVideoUrl: string | null;
      presentationVideoThumbUrl: string | null;
      experienceYears: number;
      priceCents: number;
      serviceRadiusKm: number;
      latitude: number;
      longitude: number;
      serviceMode: ProviderServiceMode;
      fixedLocations: Array<{
        id?: string;
        name: string;
        address?: string;
        latitude?: number;
        longitude?: number;
        radiusKm?: number;
      }>;
      excludedLocations: string[];
      categoryIds: string[];
      specialties: string[];
      minBookingNoticeHours: number;
    }>
  ) {
    return apiRequest<unknown>("/providers/profile", { method: "PUT", token, body });
  },
  myCredentials(token: string) {
    return apiRequest<ProviderCredentials>("/providers/me/credentials", { token });
  },
  upsertMyCredentials(
    token: string,
    body: {
      crefNumber: string;
      crefDocumentUrl?: string;
      credentials?: ProviderCredentialsDocument[];
    }
  ) {
    return apiRequest<ProviderCredentials>("/providers/me/credentials", {
      method: "PUT",
      token,
      body
    });
  },
  dashboardStudents(token: string) {
    return apiRequest<ProviderDashboardStudentsResponse>("/providers/dashboard/students", {
      token
    });
  },
  dashboardStudentDetail(token: string, clientId: string) {
    return apiRequest<ProviderStudentManagementDetail>(
      `/providers/dashboard/students/${clientId}`,
      {
        token
      }
    );
  },
  upsertStudentPhysicalAssessment(
    token: string,
    clientId: string,
    input: {
      weight?: string;
      height?: string;
      imc?: string;
      bodyFatPercent?: string;
      muscleMass?: string;
      circumferences?: string;
      waist?: string;
      hip?: string;
      chest?: string;
      arm?: string;
      thigh?: string;
    }
  ) {
    return apiRequest<ProviderStudentPhysicalAssessment>(
      `/providers/dashboard/students/${clientId}/physical-assessment`,
      {
        method: "PUT",
        token,
        body: input
      }
    );
  },
  getStudentAnamnesis(token: string, clientId: string) {
    return apiRequest<StudentAnamnesisResponse>(
      `/providers/dashboard/students/${clientId}/anamnesis`,
      { token }
    );
  },
  getTimeline(token: string) {
    return apiRequest<ProviderTimelineResponse>("/providers/me/timeline", { token });
  },
};

// Bloco 5 (assinatura do profissional).
export type ProviderSubscriptionStatus = "TRIALING" | "PENDING_PAYMENT" | "ACTIVE" | "PAST_DUE" | "CANCELED";
export type ProviderSubscription = {
  status: ProviderSubscriptionStatus;
  isFounder: boolean;
  priceCents: number;
  // Realinhamento com o Will (2026-08-26): preço padrão pra onde o valor
  // sobe depois que o preço promocional do fundador vence (12 meses) —
  // sempre presente, só é relevante mostrar quando isFounder &&
  // priceCents < basePriceCents (ainda dentro da janela promocional).
  basePriceCents: number;
  priceLockedUntil: string | null;
  trialEndsAt: string | null;
  nextBillingAt: string | null;
  cancelAtPeriodEnd: boolean;
  canceledAt: string | null;
  lastChargeAt: string | null;
  lastChargeStatus: string | null;
  hasCard: boolean;
  cardBrand: string | null;
  cardLast4: string | null;
};
export const providerSubscriptionApi = {
  myStatus(token: string) {
    return apiRequest<ProviderSubscription>("/providers/me/subscription", { token });
  },
  cancel(token: string) {
    return apiRequest<ProviderSubscription>("/providers/me/subscription/cancel", { method: "POST", token });
  },
  reactivate(token: string) {
    return apiRequest<ProviderSubscription>("/providers/me/subscription/reactivate", { method: "POST", token });
  },
  chargeNow(token: string) {
    return apiRequest<ProviderSubscription>("/providers/me/subscription/charge-now", { method: "POST", token });
  }
};

export const availabilityApi = {
  me(token: string) {
    return apiRequest<Availability[]>("/availability/me", { token });
  },
  create(
    token: string,
    body: { weekday: number; startTime: string; endTime: string; isActive?: boolean }
  ) {
    return apiRequest<Availability>("/availability", { method: "POST", token, body });
  },
  delete(token: string, availabilityId: string, force?: boolean, cancelBookings?: boolean) {
    const params = new URLSearchParams();
    if (force) params.set("force", "true");
    if (cancelBookings) params.set("cancelBookings", "true");
    const qs = params.toString();
    return apiRequest<void>(`/availability/${availabilityId}${qs ? `?${qs}` : ""}`, { method: "DELETE", token });
  }
};

export type ProviderManualBlock = {
  id: string;
  providerId: string;
  date: string;
  startTime: string;
  endTime: string;
  label: string;
  location?: string | null;
  createdAt: string;
  updatedAt: string;
};

export const manualBlocksApi = {
  list(token: string) {
    return apiRequest<ProviderManualBlock[]>("/manual-blocks", { token });
  },
  create(
    token: string,
    body: { date: string; startTime: string; endTime: string; label: string; location?: string }
  ) {
    return apiRequest<ProviderManualBlock>("/manual-blocks", { method: "POST", token, body });
  },
  delete(token: string, blockId: string) {
    return apiRequest<void>(`/manual-blocks/${blockId}`, { method: "DELETE", token });
  },
};

export const bookingsApi = {
  me(token: string) {
    return apiRequest<Booking[]>("/bookings/me", { token });
  },
  create(
    token: string,
    body: {
      providerId: string;
      categoryId: string;
      scheduledAt: string;
      offerId?: string;
      paymentMethod?: PaymentMethod;
      notes?: string;
      sessionLocation?: string;
      clientLatitude?: number;
      clientLongitude?: number;
      packageId?: string;
      acknowledgedImmediateExecution?: boolean;
    }
  ) {
    return apiRequest<Booking>("/bookings", { method: "POST", token, body });
  },
  updateStatus(
    token: string,
    bookingId: string,
    status: "CONFIRMED" | "CANCELLED" | "COMPLETED",
    completionProof?: CompletionProofInput
  ) {
    return apiRequest<Booking>(`/bookings/${bookingId}/status`, {
      method: "PATCH",
      token,
      body: {
        status,
        ...(completionProof ? { completionProof } : {})
      }
    });
  },
  attendanceCode(token: string, bookingId: string) {
    return apiRequest<AttendanceCodeResponse>(`/bookings/${bookingId}/attendance-code`, {
      token
    });
  },
  // Achado em teste manual (2026-10-15): "Cancelar plano" pra vinculo
  // puramente avulso so cancelava 1 booking (o usado so pra identificar o
  // profissional), deixando outros agendamentos pendentes/confirmados com
  // o mesmo profissional ativos - o vinculo nunca era liberado de verdade.
  // Este endpoint cancela todos de uma vez.
  cancelProviderEngagement(token: string, providerId: string) {
    return apiRequest<{ cancelled: number; total: number }>("/bookings/cancel-provider-engagement", {
      method: "POST",
      token,
      body: { providerId }
    });
  },
  verifyAttendanceCode(token: string, bookingId: string, code: string) {
    return apiRequest<{
      bookingId: string;
      validated: boolean;
      validatedAt?: string | null;
    }>(`/bookings/${bookingId}/attendance-code/verify`, {
      method: "POST",
      token,
      body: { code }
    });
  },
  verifyAttendanceQr(token: string, bookingId: string, qrToken: string) {
    return apiRequest<{
      bookingId: string;
      validated: boolean;
      validatedAt?: string | null;
    }>(`/bookings/${bookingId}/attendance-code/verify-qr`, {
      method: "POST",
      token,
      body: { qrToken }
    });
  },
  reportNoShow(token: string, bookingId: string, reportReason?: string) {
    return apiRequest<Booking>(`/bookings/${bookingId}/report-no-show`, {
      method: "POST",
      token,
      body: { reportReason }
    });
  },
  contestNoShow(token: string, bookingId: string, contestReason?: string) {
    return apiRequest<{
      id: string;
      bookingId: string;
      reportedUserId: string;
      reportedByUserId: string;
      status: "PENDING" | "CONTESTED" | "RESOLVED" | "WITHDRAWN";
      contestDeadlineAt: string;
      contestedAt: string | null;
      resolvedAt: string | null;
    }>(`/bookings/${bookingId}/contest-no-show`, {
      method: "POST",
      token,
      body: { contestReason }
    });
  },
  withdrawNoShow(token: string, bookingId: string) {
    return apiRequest<Booking>(`/bookings/${bookingId}/withdraw-no-show`, {
      method: "POST",
      token
    });
  },
  contestAutoCapture(token: string, bookingId: string, reason?: string) {
    return apiRequest<unknown>(`/bookings/${bookingId}/contest-auto-capture`, {
      method: "POST",
      token,
      body: { reason }
    });
  }
};

export type ChatMessage = {
  id: string;
  senderId: string | null;
  isSystem?: boolean;
  content: string;
  readAt: string | null;
  createdAt: string;
};

export type ChatSummary = {
  bookingId: string;
  bookingStatus: "PENDING" | "CONFIRMED" | "COMPLETED" | "CANCELLED";
  isOpen: boolean;
  providerId: string;
  otherUser: { name: string; photoUrl?: string | null };
  clientId: string;
  lastMessage: {
    content: string;
    createdAt: string;
    isMine: boolean;
    isSystem: boolean;
  };
  unreadCount: number;
};

export type ChatMessagesResponse = {
  messages: ChatMessage[];
  isOpen: boolean;
  otherUser: { name: string; photoUrl?: string | null };
};

export type ChatOtherUserResponse = {
  name: string;
  photoUrl?: string | null;
};

export const chatApi = {
  myChats(token: string) {
    return apiRequest<ChatSummary[]>("/bookings/me/chats", { token });
  },
  getOtherUser(token: string, bookingId: string) {
    return apiRequest<ChatOtherUserResponse>(`/bookings/${bookingId}/other-user`, { token });
  },
  getMessages(token: string, bookingId: string) {
    return apiRequest<ChatMessagesResponse>(`/bookings/${bookingId}/messages`, { token });
  },
  sendMessage(token: string, bookingId: string, content: string) {
    return apiRequest<ChatMessage>(`/bookings/${bookingId}/messages`, {
      method: "POST",
      token,
      body: { content }
    });
  },
  // Épico de Frentes, Frente 9, Lote 10: denúncia de mensagem no chat.
  reportMessage(token: string, bookingId: string, messageId: string, reason?: string) {
    return apiRequest<void>(`/bookings/${bookingId}/messages/${messageId}/report`, {
      method: "POST",
      token,
      body: { reason }
    });
  }
};

// Épico de Frentes, Frente 9, Lote 8: chat de consultoria (mobile) - mesma
// forma do chatApi de agendamento, batendo em /consultancy em vez de
// /bookings (backend novo do Lote 7).
export type ConsultancyChatSummary = {
  contractId: string;
  contractStatus: string;
  isOpen: boolean;
  providerId: string;
  otherUser: { name: string; photoUrl?: string | null };
  clientId: string;
  lastMessage: {
    content: string;
    createdAt: string;
    isMine: boolean;
    isSystem: boolean;
  };
  unreadCount: number;
};

export const consultancyChatApi = {
  myChats(token: string) {
    return apiRequest<ConsultancyChatSummary[]>("/consultancy/my/chats", { token });
  },
  getOtherUser(token: string, contractId: string) {
    return apiRequest<ChatOtherUserResponse>(`/consultancy/contracts/${contractId}/other-user`, { token });
  },
  getMessages(token: string, contractId: string) {
    return apiRequest<ChatMessagesResponse>(`/consultancy/contracts/${contractId}/messages`, { token });
  },
  sendMessage(token: string, contractId: string, content: string) {
    return apiRequest<ChatMessage>(`/consultancy/contracts/${contractId}/messages`, {
      method: "POST",
      token,
      body: { content }
    });
  },
  // Épico de Frentes, Frente 9, Lote 10: denúncia de mensagem no chat.
  reportMessage(token: string, contractId: string, messageId: string, reason?: string) {
    return apiRequest<void>(`/consultancy/contracts/${contractId}/messages/${messageId}/report`, {
      method: "POST",
      token,
      body: { reason }
    });
  }
};

export const reviewsApi = {
  // Frente 9 (segunda camada), Lote 4: avaliação passa a aceitar
  // contractId (consultoria online) além de bookingId (presencial) -
  // exatamente um dos dois.
  create(
    token: string,
    body:
      | { bookingId: string; contractId?: undefined; rating: number; comment?: string }
      | { bookingId?: undefined; contractId: string; rating: number; comment?: string }
  ) {
    return apiRequest<unknown>("/reviews", { method: "POST", token, body });
  },
  respond(token: string, reviewId: string, response: string) {
    return apiRequest<unknown>(`/reviews/${reviewId}/response`, {
      method: "PATCH",
      token,
      body: { response }
    });
  },
  mine(token: string, params?: { skip?: number; take?: number }) {
    const query = new URLSearchParams();
    if (params?.skip) query.set("skip", String(params.skip));
    if (params?.take) query.set("take", String(params.take));
    const qs = query.toString();
    return apiRequest<{ reviews: ProviderReview[]; total: number; skip: number; take: number }>(
      `/reviews/mine${qs ? `?${qs}` : ""}`,
      { token }
    );
  }
};

export const favoritesApi = {
  list(token: string) {
    return apiRequest<Favorite[]>("/favorites", { token });
  },
  add(token: string, providerId: string) {
    return apiRequest<Favorite>("/favorites", { method: "POST", token, body: { providerId } });
  },
  remove(token: string, providerId: string) {
    return apiRequest<void>(`/favorites/${providerId}`, { method: "DELETE", token });
  },
  countFavoritedByMe(token: string) {
    return apiRequest<{ count: number }>("/favorites/favorited-by-me", { token });
  }
};

export const paymentsApi = {
  customerStatus(token: string) {
    return apiRequest<CustomerPaymentStatus>("/payments/customer", { token });
  },
  createCustomerSetupIntent(token: string) {
    return apiRequest<CustomerSetupIntent>("/payments/customer/setup-intent", {
      method: "POST",
      token,
      body: {}
    });
  },
  confirmCustomerSetupIntent(token: string, setupIntentId: string) {
    return apiRequest<void>("/payments/customer/setup-intent/confirm", {
      method: "POST",
      token,
      body: { setupIntentId }
    });
  },
  confirmCustomerSetupIntentWithMetadata(
    token: string,
    input: {
      setupIntentId?: string;
      cardToken?: string;
      nickname?: string;
      makeDefault?: boolean;
    }
  ) {
    return apiRequest<void>("/payments/customer/setup-intent/confirm", {
      method: "POST",
      token,
      body: input
    });
  },
  listCustomerCards(token: string) {
    return apiRequest<CustomerCardSummary[]>("/payments/customer/cards", { token });
  },
  updateCustomerCardNickname(token: string, cardId: string, nickname: string) {
    return apiRequest<CustomerCardSummary[]>(`/payments/customer/cards/${cardId}`, {
      method: "PATCH",
      token,
      body: { nickname }
    });
  },
  setCustomerCardDefault(token: string, cardId: string) {
    return apiRequest<CustomerCardSummary[]>(`/payments/customer/cards/${cardId}/default`, {
      method: "PATCH",
      token,
      body: {}
    });
  },
  removeCustomerCard(token: string, cardId: string) {
    return apiRequest<CustomerCardSummary[]>(`/payments/customer/cards/${cardId}`, {
      method: "DELETE",
      token
    });
  },
  selectBookingPaymentMethod(
    token: string,
    bookingId: string,
    input: {
      method: "CARD" | "PIX";
      customerCardId?: string;
    }
  ) {
    return apiRequest<PaymentStatusResponse>(`/payments/booking/${bookingId}/method`, {
      method: "PATCH",
      token,
      body: input
    });
  },
  setupCustomer(token: string, paymentMethodId: string) {
    return apiRequest<void>("/payments/customer/setup", {
      method: "POST",
      token,
      body: { paymentMethodId }
    });
  },
  createOnboardingLink(
    token: string,
    body?: {
      returnUrl?: string;
      refreshUrl?: string;
    }
  ) {
    return apiRequest<ProviderAccountCreate>("/payments/provider/account/onboarding-link", {
      method: "POST",
      token,
      body: body ?? {}
    });
  },
  providerStatus(token: string) {
    return apiRequest<ProviderAccountStatus>("/payments/provider/account", { token });
  },
  bookingPayment(token: string, bookingId: string) {
    // Raio-X Rodada 2, Lote 4: agendamentos gerados por ciclo de pacote de
    // horário fixo (activateCycle) não têm Payment próprio — a API devolve
    // null (200) em vez de 404 nesse caso, não é um erro.
    return apiRequest<PaymentStatusResponse | null>(`/payments/booking/${bookingId}`, { token });
  },
  createPixCharge(token: string, bookingId: string) {
    return apiRequest<PixChargeResponse>(`/payments/booking/${bookingId}/pix/charge`, {
      method: "POST",
      token,
      body: {}
    });
  }
};

// ─── Financial Management ─────────────────────────────────────────────────

export type FinancialStudentType = "PRESENTIAL" | "ONLINE" | "APP" | "BOTH";
export type FinancialExpenseCategory =
  | "GYM" | "TRANSPORT" | "EQUIPMENT" | "MARKETING"
  | "FORMATION" | "SOFTWARE" | "PROFESSIONAL_SERVICES" | "RENT" | "UNIFORM" | "NUTRITION"
  | "OTHER";

export type WeeklyScheduleSlot = {
  dayOfWeek: number; // 0=domingo, 1=segunda, ..., 6=sábado
  startTime: string; // "HH:mm"
  endTime: string;   // "HH:mm"
};

export type FinancialRecurrence = "RECURRING" | "ONE_TIME";

export type FinancialStudent = {
  id: string;
  providerId: string;
  name: string;
  monthlyValueCents: number;
  type: FinancialStudentType;
  weeklyFrequency: number;
  isActive: boolean;
  paymentDueDay?: number | null;
  notes?: string | null;
  location?: string | null;
  weeklySchedule?: WeeklyScheduleSlot[] | null;
  recurrence: FinancialRecurrence;
  startDate: string;
  recurrenceEndDate?: string | null;
  /** calculado pelo backend: esse aluno "cobra" no mês atual? */
  billableThisMonth: boolean;
  createdAt: string;
  updatedAt: string;
};

export type FinancialIncome = {
  id: string;
  providerId: string;
  studentId?: string | null;
  description: string;
  amountCents: number;
  source: string;
  paidAt: string;
  recurrence: FinancialRecurrence;
  recurrenceEndDate?: string | null;
  /** true quando é uma projeção de um lançamento recorrente de mês anterior (não editável diretamente) */
  isVirtual?: boolean;
  createdAt: string;
  student?: { id: string; name: string } | null;
};

export type FinancialExpense = {
  id: string;
  providerId: string;
  description: string;
  amountCents: number;
  category: FinancialExpenseCategory;
  paidAt: string;
  recurrence: FinancialRecurrence;
  recurrenceEndDate?: string | null;
  isVirtual?: boolean;
  createdAt: string;
};

export type FinancialGoal = {
  id: string;
  providerId: string;
  month: string;
  targetRevenueCents?: number | null;
  targetStudents?: number | null;
  targetWeeklyClasses?: number | null;
};

export type FinancialDashboard = {
  month: string;
  /** receitas manuais ? fora do app (aba Receitas) */
  totalRevenueCents: number;
  /** receitas realizadas pelo app ? agendamentos COMPLETED */
  appRevenueCents: number;
  /** receita prevista - agendamentos CONFIRMED ainda nao entregues */
  confirmedRevenueCents: number;
  totalExpensesCents: number;
  netProfitCents: number;
  growthPct: number | null;
  activeStudents: number;
  totalClassesThisMonth: number;
  avgClassesPerDay: number;
  weeklyClasses: number;
  /** Frente 3 (segunda camada), Lote 6: receita da semana corrente, todos os tipos (presencial+consultoria+pacote+renovação), já descontando estorno. */
  weeklyRevenueCents: number;
  /** Frente 3 (segunda camada), Lote 7: dívida em aberto (PENDING/NOTIFIED) nascida de disputa resolvida contra o profissional. */
  outstandingDebtCents: number;
  goal: FinancialGoal | null;
  dailyRevenue: Record<string, number>;
};

export type FinancialReport = {
  months: Array<{
    month: string;
    revenueCents: number;
    appRevenueCents: number;
    expensesCents: number;
    netCents: number;
    classes: number;
  }>;
  bestMonth: { month: string; revenueCents: number } | null;
  avgRevenueCents: number;
};

/** Cliente que comprou servico diretamente pelo app (agrupado por cliente/mes) */
export type FinancialAppClient = {
  clientId: string;
  name: string;
  /** sessoes concluidas + consultorias pagas - receita realizada */
  completedCents: number;
  /** sessoes agendadas (CONFIRMED) - receita prevista */
  confirmedCents: number;
  sessionCount: number;
  confirmedSessionCount: number;
  /** consultorias com pagamento capturado neste periodo */
  contractCount: number;
  /** ciclos de pacote presencial capturados neste periodo */
  packageCycleCount: number;
  /** Frente 3 (segunda camada), Lote 5: renovações de ficha (2ª em diante) — antes não entravam nesta lista. */
  renewalCount: number;
  services: string[];
  latestAt: string;
};

export type FinancialPayoutItem = {
  id: string;
  type: "PRESENTIAL" | "CONSULTANCY" | "PRESENTIAL_PACKAGE" | "CONSULTANCY_RENEWAL";
  bookingId: string | null;
  amountCents: number;
  providerAmountCents: number;
  platformFeeCents: number;
  refundedAmountCents: number;
  method: string;
  status: string;
  capturedAt: string | null;
  scheduledAt: string | null;
  offerTitle: string | null;
};

export type FinancialPayouts = {
  pendingCents: number;
  availableCents: number;
  /** Épico de Frentes, Frente 7, Lote 7: bruto no mesmo escopo de availableCents (todos os tipos de receita, não só presencial). */
  grossCents: number;
  /** Frente 3 (segunda camada), Lote 3: comissão real da plataforma — diferente de "gross - available", que também inclui qualquer valor estornado. */
  platformFeeCents: number;
  /** Frente 3 (segunda camada), Lote 3: quanto do bruto voltou pro cliente via estorno. gross = platformFee + available + refunded. */
  refundedCents: number;
  payments: FinancialPayoutItem[];
};

export type DebtRecordStatus = "PENDING" | "NOTIFIED" | "PAID" | "WRITTEN_OFF";

export type DebtRecord = {
  id: string;
  amountCents: number;
  reason: string;
  status: DebtRecordStatus;
  paidAt?: string | null;
  createdAt: string;
  pendingPixQrCodeUrl?: string | null;
  pendingPixCopyPasteCode?: string | null;
  pendingPixExpiresAt?: string | null;
  disputeCase: { id: string; type: AdminDisputeCaseType };
};

export const debtsApi = {
  myDebts(token: string) {
    return apiRequest<DebtRecord[]>("/debts/my", { token });
  },
  payDebt(token: string, debtId: string, method: "CARD" | "PIX" = "CARD") {
    return apiRequest<DebtRecord>(`/debts/${debtId}/pay`, { method: "POST", token, body: { method } });
  },
  providerDebts(token: string) {
    return apiRequest<DebtRecord[]>("/debts/provider/my", { token });
  }
};

export const financialApi = {
  dashboard(token: string, month?: string) {
    const q = month ? `?month=${month}` : "";
    return apiRequest<FinancialDashboard>(`/financial/dashboard${q}`, { token });
  },
  report(token: string, months = 6) {
    return apiRequest<FinancialReport>(`/financial/report?months=${months}`, { token });
  },
  payouts(token: string, month?: string) {
    const q = month ? `?month=${month}` : "";
    return apiRequest<FinancialPayouts>(`/financial/payouts${q}`, { token });
  },
  exportTransactionsCsv(token: string) {
    return apiRequest<string>("/financial/transactions/export", { token });
  },
  listAppClients(token: string, month?: string) {
    const q = month ? `?month=${month}` : "";
    return apiRequest<FinancialAppClient[]>(`/financial/app-clients${q}`, { token });
  },
  listStudents(token: string, month?: string) {
    const q = month ? `?month=${month}` : "";
    return apiRequest<FinancialStudent[]>(`/financial/students${q}`, { token });
  },
  createStudent(token: string, body: { name: string; monthlyValueCents: number; type: FinancialStudentType; weeklyFrequency?: number; paymentDueDay?: number; notes?: string; location?: string; weeklySchedule?: WeeklyScheduleSlot[]; recurrence?: FinancialRecurrence; startDate?: string; recurrenceEndDate?: string | null }) {
    return apiRequest<FinancialStudent>("/financial/students", { method: "POST", token, body });
  },
  updateStudent(token: string, id: string, body: Partial<{ name: string; monthlyValueCents: number; type: FinancialStudentType; weeklyFrequency: number; isActive: boolean; paymentDueDay: number | null; notes: string; location: string; weeklySchedule: WeeklyScheduleSlot[]; recurrence: FinancialRecurrence; startDate: string; recurrenceEndDate: string | null }>) {
    return apiRequest<FinancialStudent>(`/financial/students/${id}`, { method: "PATCH", token, body });
  },
  deleteStudent(token: string, id: string) {
    return apiRequest<void>(`/financial/students/${id}`, { method: "DELETE", token });
  },
  listIncomes(token: string, month?: string) {
    const q = month ? `?month=${month}` : "";
    return apiRequest<FinancialIncome[]>(`/financial/incomes${q}`, { token });
  },
  createIncome(token: string, body: { description: string; amountCents: number; studentId?: string; paidAt: string; recurrence?: FinancialRecurrence; recurrenceEndDate?: string | null }) {
    return apiRequest<FinancialIncome>("/financial/incomes", { method: "POST", token, body });
  },
  updateIncome(token: string, id: string, body: { description?: string; amountCents?: number; studentId?: string | null; paidAt?: string; recurrence?: FinancialRecurrence; recurrenceEndDate?: string | null; occurrenceMonth?: string }) {
    return apiRequest<FinancialIncome>(`/financial/incomes/${id}`, { method: "PATCH", token, body });
  },
  deleteIncome(token: string, id: string, beforeMonth?: string) {
    const q = beforeMonth ? `?beforeMonth=${beforeMonth}` : "";
    return apiRequest<void>(`/financial/incomes/${id}${q}`, { method: "DELETE", token });
  },
  listExpenses(token: string, month?: string) {
    const q = month ? `?month=${month}` : "";
    return apiRequest<FinancialExpense[]>(`/financial/expenses${q}`, { token });
  },
  createExpense(token: string, body: { description: string; amountCents: number; category?: FinancialExpenseCategory; paidAt: string; recurrence?: FinancialRecurrence; recurrenceEndDate?: string | null }) {
    return apiRequest<FinancialExpense>("/financial/expenses", { method: "POST", token, body });
  },
  updateExpense(token: string, id: string, body: { description?: string; amountCents?: number; category?: FinancialExpenseCategory; paidAt?: string; recurrence?: FinancialRecurrence; recurrenceEndDate?: string | null; occurrenceMonth?: string }) {
    return apiRequest<FinancialExpense>(`/financial/expenses/${id}`, { method: "PATCH", token, body });
  },
  deleteExpense(token: string, id: string, beforeMonth?: string) {
    const q = beforeMonth ? `?beforeMonth=${beforeMonth}` : "";
    return apiRequest<void>(`/financial/expenses/${id}${q}`, { method: "DELETE", token });
  },
  getGoal(token: string, month?: string) {
    const q = month ? `?month=${month}` : "";
    return apiRequest<FinancialGoal | null>(`/financial/goals${q}`, { token });
  },
  upsertGoal(token: string, body: { month: string; targetRevenueCents?: number | null; targetStudents?: number | null; targetWeeklyClasses?: number | null }) {
    return apiRequest<FinancialGoal>("/financial/goals", { method: "PUT", token, body });
  }
};

export const notificationsApi = {
  inbox(token: string, take = 100, skip = 0) {
    return apiRequest<NotificationInboxItem[]>(`/notifications/inbox?take=${take}&skip=${skip}`, {
      token
    });
  },
  unreadCount(token: string) {
    return apiRequest<{ unread: number }>("/notifications/inbox/unread-count", { token });
  },
  // Teste manual C13.1 (22/10/2026): apagar de verdade (some em todo
  // aparelho e não volta ao atualizar) — antes "apagar" só marcava como lida
  // (central) ou escondia no próprio aparelho (sino).
  dismiss(token: string, id: string) {
    return apiRequest<void>(`/notifications/inbox/${id}`, { method: "DELETE", token });
  },
  dismissAll(token: string) {
    return apiRequest<void>("/notifications/inbox", { method: "DELETE", token });
  },
  markAllRead(token: string) {
    return apiRequest<void>("/notifications/inbox/read-all", {
      method: "PATCH",
      token,
      body: {}
    });
  },
  markAsRead(token: string, id: string) {
    return apiRequest<void>(`/notifications/inbox/${id}/read`, {
      method: "PATCH",
      token,
      body: {}
    });
  },
  listDevices(token: string) {
    return apiRequest<PushDevice[]>("/notifications/devices", { token });
  },
  registerDevice(
    token: string,
    body: {
      token: string;
      platform?: "ios" | "android" | "web" | "unknown";
      appVersion?: string;
      deviceName?: string;
    }
  ) {
    return apiRequest<PushDevice>("/notifications/devices", { method: "POST", token, body });
  },
  unregisterDevice(token: string, pushToken: string) {
    return apiRequest<void>("/notifications/devices", {
      method: "DELETE",
      token,
      body: { token: pushToken }
    });
  }
};

export const consultancyApi = {
  promotions() {
    return apiRequest<PromotionFeedItem[]>("/consultancy/promotions");
  },
  providerCatalog(providerId: string) {
    return apiRequest<ProviderConsultancyCatalog>(`/consultancy/providers/${providerId}/catalog`);
  },
  myTraining(token: string) {
    return apiRequest<MyTrainingResponse>("/consultancy/my/training", { token });
  },
  completeTrainingPlan(token: string, trainingPlanId: string, notes?: string) {
    return apiRequest<TrainingPlanCompletion>(`/consultancy/my/training/plans/${trainingPlanId}/complete`, {
      method: "POST",
      token,
      body: { notes }
    });
  },
  myTrainingCompletions(token: string) {
    return apiRequest<TrainingPlanCompletion[]>("/consultancy/my/training/completions", { token });
  },
  myRequests(token: string) {
    return apiRequest<ConsultancyRequest[]>("/consultancy/my/requests", { token });
  },
  myArchivedRequests(
    token: string,
    params?: {
      status?: "ALL" | "REFUSED" | "EXPIRED" | "EXPIRED_REFUNDED" | "ARCHIVED";
    }
  ) {
    const query = new URLSearchParams();
    if (params?.status) {
      query.set("status", params.status);
    }
    const suffix = query.toString() ? `?${query}` : "";
    return apiRequest<ConsultancyRequest[]>(`/consultancy/my/requests/archived${suffix}`, {
      token
    });
  },
  createRequest(
    token: string,
    body: {
      providerId: string;
      quotedOfferId?: string;
      trainingNeedText?: string;
      limitationText?: string;
      extraInfoText?: string;
    }
  ) {
    return apiRequest<ConsultancyRequest>("/consultancy/requests", {
      method: "POST",
      token,
      body
    });
  },
  decideRequest(
    token: string,
    requestId: string,
    body: {
      decision: "ACCEPT" | "REFUSE";
      paymentMethod?: ConsultancyPaymentMethod;
      acknowledgedImmediateExecution?: boolean;
    }
  ) {
    return apiRequest<{
      request: ConsultancyRequest;
      contract: ConsultancyContract | null;
      // Frente 9 (segunda camada), Lote 3: o backend sempre devolveu isso,
      // mas o tipo aqui descartava o campo - o app nunca sabia se o Pix
      // ficou pendente (agora também persistido, ver MyTrainingResponse).
      payment?: {
        status: "PENDING" | "CAPTURED";
        method: ConsultancyPaymentMethod;
        pix?: { qrCodeUrl: string | null; copyAndPasteCode: string | null; hostedInstructionsUrl: string | null; expiresAt: string | null } | null;
      };
    }>(`/consultancy/requests/${requestId}/decision`, {
      method: "POST",
      token,
      body
    });
  },
  cancelContract(token: string, contractId: string) {
    return apiRequest<ConsultancyContract>(`/consultancy/contracts/${contractId}/cancel`, {
      method: "POST",
      token
    });
  },
  contestDelivery(token: string, contractId: string, reason?: string) {
    return apiRequest<unknown>(`/consultancy/contracts/${contractId}/contest-delivery`, {
      method: "POST",
      token,
      body: { reason }
    });
  },
  providerRequests(token: string) {
    return apiRequest<ConsultancyRequest[]>("/consultancy/provider/requests", { token });
  },
  providerArchivedRequests(
    token: string,
    params?: {
      status?: "ALL" | "REFUSED" | "EXPIRED" | "EXPIRED_REFUNDED" | "ARCHIVED";
    }
  ) {
    const query = new URLSearchParams();
    if (params?.status) {
      query.set("status", params.status);
    }
    const suffix = query.toString() ? `?${query}` : "";
    return apiRequest<ConsultancyRequest[]>(
      `/consultancy/provider/requests/archived${suffix}`,
      {
        token
      }
    );
  },
  upsertProviderSettings(
    token: string,
    body: {
      enabled: boolean;
    }
  ) {
    return apiRequest<{
      id: string;
      enabled: boolean;
      providerId: string;
    }>("/consultancy/provider/settings", {
      method: "PUT",
      token,
      body
    });
  },
  providerSettings(token: string) {
    return apiRequest<{
      id: string | null;
      enabled: boolean;
      providerId: string;
    }>("/consultancy/provider/settings", {
      token
    });
  },
  providerOffers(token: string) {
    return apiRequest<ProviderServiceOffer[]>("/consultancy/provider/offers", { token });
  },
  createProviderOffer(
    token: string,
    body: {
      kind: ServiceOfferKind;
      title: string;
      billingCycle: OfferBillingCycle;
      daysPerWeek?: number;
      comboPresentialDaysPerWeek?: number;
      comboOnlineDaysPerWeek?: number;
      priceCents: number;
      isPromotion?: boolean;
      promotionPriceCents?: number;
      promotionEndsAt?: string;
      promotionLabel?: string;
      isActive?: boolean;
      presentialPackageMode?: PresentialPackageMode;
      presentialHasFixedTerm?: boolean;
      presentialTotalCycles?: number;
      presentialSessionsPerCycle?: number;
      comboPresentialShareCents?: number;
      comboConsultancyShareCents?: number;
      acceptsPix?: boolean;
      acceptsDebitCard?: boolean;
      acceptsCreditCard?: boolean;
      fichaValidityDays?: number;
      offerServiceMode?: ProviderServiceMode;
    }
  ) {
    return apiRequest<ProviderServiceOffer>("/consultancy/provider/offers", {
      method: "POST",
      token,
      body
    });
  },
  updateProviderOffer(
    token: string,
    offerId: string,
    body: {
      title?: string;
      priceCents?: number;
      daysPerWeek?: number;
      comboPresentialDaysPerWeek?: number;
      comboOnlineDaysPerWeek?: number;
      isPromotion?: boolean;
      promotionPriceCents?: number;
      promotionEndsAt?: string;
      promotionLabel?: string;
      isActive?: boolean;
      presentialPackageMode?: PresentialPackageMode | null;
      presentialHasFixedTerm?: boolean;
      presentialTotalCycles?: number | null;
      presentialSessionsPerCycle?: number | null;
      comboPresentialShareCents?: number | null;
      comboConsultancyShareCents?: number | null;
      acceptsPix?: boolean;
      acceptsDebitCard?: boolean;
      acceptsCreditCard?: boolean;
      fichaValidityDays?: number | null;
      offerServiceMode?: ProviderServiceMode | null;
    }
  ) {
    return apiRequest<ProviderServiceOffer>(`/consultancy/provider/offers/${offerId}`, {
      method: "PATCH",
      token,
      body
    });
  },
  deleteProviderOffer(token: string, offerId: string) {
    return apiRequest<void>(`/consultancy/provider/offers/${offerId}`, {
      method: "DELETE",
      token
    });
  },
  providerPlans(token: string) {
    return apiRequest<TrainingPlan[]>("/consultancy/provider/plans", { token });
  },
  createProviderPlan(
    token: string,
    body: {
      title: string;
      description?: string;
      isPrebuilt?: boolean;
      exercises: Array<{
        sortOrder?: number;
        exerciseId?: string;
        name: string;
        repetitionsSets: string;
        load: string;
        restSeconds?: number;
        restLabel?: string;
        demoVideoUrl?: string;
      }>;
    }
  ) {
    return apiRequest<TrainingPlan>("/consultancy/provider/plans", {
      method: "POST",
      token,
      body
    });
  },
  updateProviderPlan(
    token: string,
    planId: string,
    body: Partial<{
      title: string;
      description?: string;
      isActive: boolean;
      exercises: Array<{
        sortOrder?: number;
        exerciseId?: string;
        name: string;
        repetitionsSets: string;
        load: string;
        restSeconds?: number;
        restLabel?: string;
        demoVideoUrl?: string;
      }>;
    }>
  ) {
    return apiRequest<TrainingPlan>(`/consultancy/provider/plans/${planId}`, {
      method: "PATCH",
      token,
      body
    });
  },
  deleteProviderPlan(token: string, planId: string) {
    return apiRequest<void>(`/consultancy/provider/plans/${planId}`, {
      method: "DELETE",
      token
    });
  },
  deliverContract(
    token: string,
    contractId: string,
    body: {
      title: string;
      description?: string;
      exercises: Array<{
        sortOrder?: number;
        exerciseId?: string;
        name: string;
        repetitionsSets: string;
        load: string;
        restLabel?: string;
        demoVideoUrl?: string;
      }>;
    }
  ) {
    return apiRequest<TrainingPlan>(`/consultancy/contracts/${contractId}/deliver`, {
      method: "POST",
      token,
      body
    });
  },
  respondRequest(
    token: string,
    requestId: string,
    body: {
      providerResponseText: string;
      quotedOfferId: string;
    }
  ) {
    return apiRequest<ConsultancyRequest>(`/consultancy/requests/${requestId}/respond`, {
      method: "POST",
      token,
      body
    });
  },
  // Bloco 2 (aluno externo) — sem token: precisa dar pra ver antes de logar.
  previewExternalStudentInvite(inviteToken: string) {
    return apiRequest<ExternalStudentInvitePreview>(
      `/consultancy/external-students/invites/${encodeURIComponent(inviteToken)}/preview`
    );
  },
  createExternalStudentInvite(
    token: string,
    body: {
      studentName: string;
      channel: ExternalStudentInviteChannel;
      phone?: string;
      email?: string;
    }
  ) {
    return apiRequest<{ invite: ExternalStudentInvite; inviteToken: string }>(
      "/consultancy/external-students/invites",
      { method: "POST", token, body }
    );
  },
  listExternalStudentInvites(token: string) {
    return apiRequest<ExternalStudentInvite[]>("/consultancy/external-students/invites", { token });
  },
  cancelExternalStudentInvite(token: string, inviteId: string) {
    return apiRequest<ExternalStudentInvite>(`/consultancy/external-students/invites/${inviteId}/cancel`, {
      method: "POST",
      token
    });
  },
  claimExternalStudentInvite(token: string, inviteToken: string, confirmSwitch?: boolean) {
    return apiRequest<ConsultancyContract>(
      `/consultancy/external-students/invites/${encodeURIComponent(inviteToken)}/claim`,
      { method: "POST", token, body: { confirmSwitch } }
    );
  },
  // Bloco 4 (aluno externo): check-in periódico trimestral (90 dias).
  listExternalCheckIns(token: string) {
    return apiRequest<ExternalCheckIn[]>("/consultancy/external-students/check-ins", { token });
  },
  confirmExternalCheckIn(token: string, contractId: string) {
    return apiRequest<ConsultancyContract>(`/consultancy/external-students/check-ins/${contractId}/confirm`, {
      method: "POST",
      token
    });
  }
};

// ── Tipos Community ────────────────────────────────────────────────────────────
export type CommunityUser = {
  id: string;
  name: string;
  apelido?: string | null;
  photoUrl?: string | null;
  isFollowing?: boolean;
  followedAt?: string;
};

export type UserPublicProfile = {
  id: string;
  name: string;
  apelido?: string | null;
  photoUrl?: string | null;
  followerCount: number;
  followingCount: number;
  isFollowing: boolean;
  totalXp: number;
  currentLevel: number;
  levelName: string;
  currentStreak: number;
  longestStreak: number;
};

export type RankingEntry = {
  position: number;
  userId: string;
  name: string | null;
  apelido?: string | null;
  photoUrl?: string | null;
  xpEarned: number;
  isViewer: boolean;
};

export type RankingResponse = {
  items: RankingEntry[];
  viewerPosition: number | null;
  viewerXp: number;
  total: number;
  page: number;
  totalPages: number;
  period: "WEEKLY" | "MONTHLY" | "ALLTIME";
  periodKey: string;
};

export type FeedPostMetadata = {
  type?: "PRESENTIAL" | "ONLINE";
  providerId?: string;
  providerName?: string;
  providerPhotoUrl?: string | null;
  [key: string]: unknown;
};

export type FeedPost = {
  id: string;
  userId: string;
  type: string;
  referenceId?: string | null;
  imageUrl?: string | null;
  caption?: string | null;
  metadata?: FeedPostMetadata | null;
  isAutomatic?: boolean;
  createdAt: string;
  user?: { id: string; name: string; apelido?: string | null; photoUrl?: string | null };
  likesCount?: number;
  commentsCount?: number;
  likedByViewer?: boolean;
};

export type FeedComment = {
  id: string;
  content: string;
  createdAt: string;
  user: { id: string; name: string; photoUrl?: string | null };
};

export type GamificationProfile = {
  totalXp: number;
  currentLevel: number;
  levelName: string;
  nextLevelMinXp: number | null;
  xpToNextLevel: number | null;
  currentStreak: number;
  longestStreak: number;
  // Épico de Frentes - redesenho do streak semanal (05/08/2026)
  totalDaysTrained: number;
  currentStreakWeeks: number;
  longestStreakWeeks: number;
  trainingDaysPerWeek: number;
  daysTrainedThisWeek: number;
  weeklyXp: number;
  monthlyXp: number;
  unlockedAchievements?: Array<{
    id: string;
    achievement: { key: string; name: string; medalType: string; xpReward: number };
    unlockedAt: string;
  }>;
};

// ── presentialPackagesApi ────────────────────────────────────────────────────
export type PresentialPackageStatus = "PENDING_PAYMENT" | "ACTIVE" | "PAST_DUE" | "CANCELLED" | "EXPIRED";

export type PresentialPackageWeeklyScheduleSlot = { weekday: number; time: string };

export type PresentialPackageCycle = {
  id: string;
  packageId: string;
  cycleIndex: number;
  // Nulos pra pacotes de horário fixo pagos em cartão (cada sessão é cobrada
  // individualmente — esse registro vira só um marcador do período). Só vem
  // preenchido pra pacotes pagos em Pix (ou o formato de créditos flexíveis).
  amountCents: number | null;
  providerAmountCents: number | null;
  platformAmountCents: number | null;
  sessionsGranted: number;
  mpPaymentId?: string | null;
  capturedAt: string | null;
  periodStart: string;
  periodEnd: string;
};

export type PresentialPackage = {
  id: string;
  providerId: string;
  clientId: string;
  offerId: string;
  categoryId: string;
  consultancyContractId?: string | null;
  mode: PresentialPackageMode;
  status: PresentialPackageStatus;
  paymentMethod?: ConsultancyPaymentMethod | null;
  cycleAmountCents: number;
  billingCycle: OfferBillingCycle;
  sessionsPerCycle: number;
  weeklySchedule?: PresentialPackageWeeklyScheduleSlot[] | null;
  sessionLocation?: string | null;
  hasFixedTerm: boolean;
  totalCycles?: number | null;
  validFrom?: string | null;
  validUntil?: string | null;
  cancelledAt?: string | null;
  nextCycleIndex: number;
  nextBillingAt?: string | null;
  consecutiveFailedCycles: number;
  creditsRemainingThisCycle: number;
  lastBillingFailureReason?: string | null;
  pendingChargePixQrCodeUrl?: string | null;
  pendingChargePixCopyPasteCode?: string | null;
  pendingChargePixExpiresAt?: string | null;
  createdAt: string;
  updatedAt: string;
  offer?: ProviderServiceOffer;
  provider?: { displayName: string; photoUrl?: string | null };
  client?: { id: string; name: string; photoUrl?: string | null };
  cycles?: PresentialPackageCycle[];
};

export type PresentialPackageChargeResult =
  | { status: "CAPTURED" }
  | { status: "AUTHORIZED" }
  | { status: "SCHEDULED"; sessionsScheduled: number }
  | { status: "READY"; sessionsAvailable: number }
  | {
      status: "PENDING";
      method?: "PIX";
      pix: { qrCodeUrl: string | null; copyAndPasteCode: string | null; hostedInstructionsUrl: string | null } | null;
    }
  | { status: "FAILED" };

export type PurchasePresentialPackageResponse = {
  package: PresentialPackage;
  payment: PresentialPackageChargeResult;
};

export type PurchaseComboResponse = {
  contract: unknown;
  package: PresentialPackage;
  consultancyPayment: PresentialPackageChargeResult;
  presentialPayment: PresentialPackageChargeResult;
};

export const presentialPackagesApi = {
  purchase(
    token: string,
    body: {
      offerId: string;
      categoryId: string;
      paymentMethod: "CREDIT_CARD" | "PIX";
      weeklySchedule?: PresentialPackageWeeklyScheduleSlot[];
      sessionLocation?: string;
      clientLatitude?: number;
      clientLongitude?: number;
    }
  ) {
    return apiRequest<PurchasePresentialPackageResponse>("/presential-packages", {
      method: "POST",
      token,
      body
    });
  },
  purchaseCombo(
    token: string,
    body: {
      offerId: string;
      categoryId: string;
      paymentMethod: "CREDIT_CARD" | "PIX";
      weeklySchedule?: PresentialPackageWeeklyScheduleSlot[];
      acknowledgedImmediateExecution?: boolean;
      sessionLocation?: string;
      clientLatitude?: number;
      clientLongitude?: number;
    }
  ) {
    return apiRequest<PurchaseComboResponse>("/presential-packages/combo", {
      method: "POST",
      token,
      body
    });
  },
  my(token: string) {
    return apiRequest<PresentialPackage[]>("/presential-packages/my", { token });
  },
  providerList(token: string) {
    return apiRequest<PresentialPackage[]>("/presential-packages/provider/my", { token });
  },
  detail(token: string, packageId: string) {
    return apiRequest<PresentialPackage>(`/presential-packages/${packageId}`, { token });
  },
  cancel(token: string, packageId: string) {
    return apiRequest<PresentialPackage>(`/presential-packages/${packageId}/cancel`, {
      method: "POST",
      token
    });
  }
};

// ── communityApi ───────────────────────────────────────────────────────────────
export const communityApi = {
  follow(token: string, userId: string) {
    return apiRequest<void>(`/community/follow/${userId}`, { method: "POST", token });
  },
  unfollow(token: string, userId: string) {
    return apiRequest<void>(`/community/follow/${userId}`, { method: "DELETE", token });
  },
  getFollowers(token: string, page = 1, limit = 20) {
    return apiRequest<{ items: CommunityUser[]; total: number; page: number; totalPages: number }>(
      `/community/followers?page=${page}&limit=${limit}`,
      { token }
    );
  },
  getFollowing(token: string, page = 1, limit = 20) {
    return apiRequest<{ items: CommunityUser[]; total: number; page: number; totalPages: number }>(
      `/community/following?page=${page}&limit=${limit}`,
      { token }
    );
  },
  searchUsers(token: string, query: string, page = 1, limit = 20) {
    return apiRequest<{ items: CommunityUser[]; total: number; page: number; totalPages: number }>(
      `/community/users/search?q=${encodeURIComponent(query)}&page=${page}&limit=${limit}`,
      { token }
    );
  },
  getUserPublicProfile(token: string, userId: string) {
    return apiRequest<UserPublicProfile>(`/community/users/${userId}`, { token });
  },
  getRanking(token: string, period: "WEEKLY" | "MONTHLY" | "ALLTIME" = "WEEKLY", page = 1, limit = 50) {
    return apiRequest<RankingResponse>(
      `/community/ranking?period=${period}&page=${page}&limit=${limit}`,
      { token }
    );
  },
  getFeed(token: string, page = 1, limit = 20) {
    return apiRequest<{ items: FeedPost[]; total: number; page: number; totalPages: number }>(
      `/community/feed?page=${page}&limit=${limit}`,
      { token }
    );
  },
  createPost(token: string, body: { imageUrl?: string; caption?: string }) {
    return apiRequest<void>(`/community/feed/posts`, { method: "POST", token, body });
  },
  deletePost(token: string, postId: string) {
    return apiRequest<void>(`/community/feed/posts/${postId}`, { method: "DELETE", token });
  },
  likePost(token: string, postId: string) {
    return apiRequest<{ liked: boolean }>(`/community/feed/posts/${postId}/like`, { method: "POST", token });
  },
  getComments(token: string, postId: string, page = 1, limit = 5) {
    return apiRequest<{ items: FeedComment[]; total: number; page: number; totalPages: number }>(
      `/community/feed/posts/${postId}/comments?page=${page}&limit=${limit}`,
      { token }
    );
  },
  addComment(token: string, postId: string, content: string) {
    return apiRequest<FeedComment>(`/community/feed/posts/${postId}/comments`, {
      method: "POST",
      token,
      body: { content },
    });
  },
  deleteComment(token: string, postId: string, commentId: string) {
    return apiRequest<void>(`/community/feed/posts/${postId}/comments/${commentId}`, {
      method: "DELETE",
      token,
    });
  },
  editComment(token: string, postId: string, commentId: string, content: string) {
    return apiRequest<FeedComment>(`/community/feed/posts/${postId}/comments/${commentId}`, {
      method: "PATCH",
      token,
      body: { content },
    });
  },
  reportPost(token: string, postId: string, reason?: string) {
    return apiRequest<void>(`/community/feed/posts/${postId}/report`, {
      method: "POST",
      token,
      body: { reason },
    });
  },
  getSuggestions(token: string, limit = 10) {
    return apiRequest<CommunityUser[]>(`/community/suggestions?limit=${limit}`, { token });
  },
};

// ── gamificationApi ────────────────────────────────────────────────────────────
export const gamificationApi = {
  getMyProfile(token: string) {
    return apiRequest<GamificationProfile>("/gamification/me", { token });
  },
  getAchievements(token: string) {
    return apiRequest<Array<{
      id: string;
      key: string;
      name: string;
      description: string;
      category: string;
      medalType: string;
      xpReward: number;
      conditionType: string;
      conditionValue: number;
      unlockedAt?: string | null;
    }>>("/gamification/achievements", { token });
  },
  // Épico de Frentes - redesenho do streak semanal (05/08/2026): endpoint já
  // existia no backend desde antes, mas nenhuma tela do app o chamava.
  updateTrainingDays(token: string, trainingDaysPerWeek: number) {
    return apiRequest<void>("/gamification/training-days", {
      method: "PATCH",
      token,
      body: { trainingDaysPerWeek },
    });
  },
};
