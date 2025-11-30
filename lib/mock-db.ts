interface RequestData {
  id: string;
  name: string;
  phone: string;
  immatriculation: string;
  piece: string;
  createdAt: string;
}

interface ContactData {
  id: string;
  name: string;
  email: string;
  message: string;
  createdAt: string;
}

export const requestsDb: RequestData[] = [];
export const contactsDb: ContactData[] = [];

export function addRequest(data: Omit<RequestData, 'id' | 'createdAt'>): RequestData {
  const request: RequestData = {
    ...data,
    id: Math.random().toString(36).substring(7),
    createdAt: new Date().toISOString()
  };
  requestsDb.push(request);
  return request;
}

export function addContact(data: Omit<ContactData, 'id' | 'createdAt'>): ContactData {
  const contact: ContactData = {
    ...data,
    id: Math.random().toString(36).substring(7),
    createdAt: new Date().toISOString()
  };
  contactsDb.push(contact);
  return contact;
}
