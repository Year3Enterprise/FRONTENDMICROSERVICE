export const BASE_URL = 'http://localhost:8765';

export const USERS_URL = '/usermicroservice/api/auth';
export const CUSTOMERS_URL = '/usermicroservice/api/customer';
export const COUNTRIES_URL = '/usermicroservice/api/countries';
// FIX: Ensure this ends with /api so sub-routes append correctly, 
// or match your API Gateway routing rules
export const STATES_URL = '/usermicroservice/api/states'; 
export const USERS_URL1 = '/usermicroservice/api/users';