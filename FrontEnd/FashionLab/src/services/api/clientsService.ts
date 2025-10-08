import { apiClient } from './apiConfig';

// Interfaces para el servicio de clientes
export interface Client {
  id?: string;
  tipo_documento: string;
  documento: string;
  nombre: string;
  apellido: string;
  telefono: string;
  correo: string;
  avatar?: string;
  saldo?: number;
  estado?: boolean;
}

export interface ClientCreateRequest {
  tipo_documento: string;
  documento: string;
  nombre: string;
  apellido: string;
  telefono: string;
  correo: string;
  avatar?: string;
}

class ClientsService {
  private baseURL = '/clients';

  /**
   * Obtiene todos los clientes
   */
  async getAllClients(skip: number = 0, limit: number = 100): Promise<Client[]> {
    try {
      const response = await apiClient.get<Client[]>(`${this.baseURL}/?skip=${skip}&limit=${limit}`);
      return response.data;
    } catch (error) {
      console.error('Error fetching clients:', error);
      throw new Error('Error al obtener los clientes.');
    }
  }

  /**
   * Obtiene un cliente por ID
   */
  async getClientById(clientId: string): Promise<Client> {
    try {
      const response = await apiClient.get<Client>(`${this.baseURL}/${clientId}`);
      return response.data;
    } catch (error) {
      console.error('Error fetching client:', error);
      throw new Error('Error al obtener el cliente.');
    }
  }

  /**
   * Crea un nuevo cliente
   */
  async createClient(clientData: ClientCreateRequest): Promise<Client> {
    try {
      const response = await apiClient.post<Client>(`${this.baseURL}/`, clientData);
      return response.data;
    } catch (error) {
      console.error('Error creating client:', error);
      throw new Error('Error al crear el cliente.');
    }
  }

  /**
   * Busca un cliente por documento
   */
  async findClientByDocument(documento: string): Promise<Client | null> {
    try {
      const clients = await this.getAllClients();
      return clients.find(client => client.documento === documento) || null;
    } catch (error) {
      console.error('Error searching client by document:', error);
      return null;
    }
  }

  /**
   * Busca un cliente por correo
   */
  async findClientByEmail(correo: string): Promise<Client | null> {
    try {
      const clients = await this.getAllClients();
      return clients.find(client => client.correo === correo) || null;
    } catch (error) {
      console.error('Error searching client by email:', error);
      return null;
    }
  }

  /**
   * Actualiza un cliente
   */
  async updateClient(clientId: string, clientData: Partial<ClientCreateRequest>): Promise<Client> {
    try {
      const response = await apiClient.put<Client>(`${this.baseURL}/${clientId}`, clientData);
      return response.data;
    } catch (error) {
      console.error('Error updating client:', error);
      throw new Error('Error al actualizar el cliente.');
    }
  }
}

export const clientsService = new ClientsService();
export default clientsService;