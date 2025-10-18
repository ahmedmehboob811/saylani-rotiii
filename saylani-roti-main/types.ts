
export interface StudentDetails {
  id: string;
  name: string;
  contact: string;
  course: string;
}

export interface DonationDetails {
  name: string;
  email: string;
  amount: string;
  type: 'Cash' | 'Food';
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'bot';
  text: string;
}