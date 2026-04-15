import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface ContactInput {
    projectDescription: string;
    name: string;
    email: string;
}
export interface HttpTransformArgs {
    context: Uint8Array;
    response: HttpResponse;
}
export type Timestamp = bigint;
export interface ContactSubmission {
    id: bigint;
    projectDescription: string;
    name: string;
    submittedAt: bigint;
    email: string;
}
export interface HttpResponse {
    status: bigint;
    body: Uint8Array;
    headers: Array<HttpHeader>;
}
export interface PaymentRecord {
    projectType: string;
    clientName: string;
    createdAt: Timestamp;
    clientEmail: string;
    orderId: string;
    amountPaid: bigint;
}
export interface PortfolioItem {
    id: bigint;
    title: string;
    content: string;
    tags: Array<string>;
    datePublished: bigint;
    description: string;
    excerpt: string;
    category: Category;
}
export interface CaseStudy {
    id: bigint;
    title: string;
    metrics: Array<string>;
    writingProcess: string;
    results: string;
    clientChallenge: string;
    afterSnapshot: string;
    beforeSnapshot: string;
}
export interface HttpHeader {
    value: string;
    name: string;
}
export enum Category {
    blog = "blog",
    instagram = "instagram",
    caseStudy = "caseStudy",
    creativeFiction = "creativeFiction",
    youtube = "youtube"
}
export interface backendInterface {
    addCaseStudy(study: CaseStudy): Promise<bigint>;
    addPortfolioItem(item: PortfolioItem): Promise<bigint>;
    confirmPayment(orderId: string, clientName: string, clientEmail: string, projectType: string, amountPaid: bigint): Promise<void>;
    createPaymentIntent(clientName: string, clientEmail: string, projectType: string, amount: bigint): Promise<string>;
    getCaseStudies(): Promise<Array<CaseStudy>>;
    getContactSubmissions(): Promise<Array<ContactSubmission>>;
    getPayments(): Promise<Array<PaymentRecord>>;
    getPortfolioItems(): Promise<Array<PortfolioItem>>;
    stripHeaders(args: HttpTransformArgs): Promise<HttpResponse>;
    submitContact(input: ContactInput): Promise<bigint>;
}
