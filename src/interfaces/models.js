/**
 * @typedef {'planned'|'dream'|'visited'} TripStatus
 * @typedef {'transport'|'stay'|'food'|'activity'|'other'} ExpenseCategory
 * @typedef {{id:string,title:string,city:string,country:string,region:string,startDate:string,endDate:string,status:TripStatus,budget:number,notes:string,cover:string,favorite:boolean,createdAt:string}} Trip
 * @typedef {{id:string,tripId:string,date:string,time:string,title:string,location:string,notes:string,done:boolean}} Activity
 * @typedef {{id:string,tripId:string,title:string,amount:number,category:ExpenseCategory,date:string}} Expense
 * @typedef {{trips:Trip[],activities:Activity[],expenses:Expense[]}} WanderData
 */
export const STATUSES = { planned: 'Planlandı', dream: 'Hayalimde', visited: 'Gidildi' };
export const EXPENSE_CATEGORIES = { transport: 'Ulaşım', stay: 'Konaklama', food: 'Yeme & İçme', activity: 'Aktiviteler', other: 'Diğer' };
export const COVERS = [
  { value: 'paris', label: 'Paris' },
  { value: 'cappadocia', label: 'Kapadokya' },
  { value: 'bali', label: 'Bali' },
  { value: 'kyoto', label: 'Kyoto' },
  { value: 'cologne', label: 'Köln' },
  { value: 'los-angeles', label: 'Los Angeles' },
  { value: 'sofia', label: 'Sofya' },
];
