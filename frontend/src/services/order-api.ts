import { apiClient } from '@/services/api';
import { API_CONFIG } from '@/config/api';

interface OrderProduct {
  product_id: string;
  qty: number;
  unit_price: number;
  total: number;
}

interface OrderData {
  customer_name: string;
  customer_email?: string;
  customer_phone?: string;
  products: OrderProduct[];
  grand_total: number;
}

export const orderApi = {
  createOrder: async (orderData: OrderData) => {
    return apiClient.post((API_CONFIG.BASE_URL + API_CONFIG.PREFIX + API_CONFIG.ENDPOINTS.ORDERS.ADD), orderData);
  }
};