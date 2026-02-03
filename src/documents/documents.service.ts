import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { lastValueFrom } from 'rxjs';

@Injectable()
export class DocumentsService {
 

  constructor (
    @Inject('NATS_SERVICE') private client: ClientProxy
  ) {}

  // Templates
  createTemplate(data: any) {
    return lastValueFrom(this.client.send('create_template', data));
  }

  getTemplates() {
    return lastValueFrom(this.client.send('get_templates', {}));
  }

  // SubTemplates
  createSubTemplate(data: any) {
    return lastValueFrom(this.client.send('create_subtemplate', data));
  }

  getSubTemplates() {
    return lastValueFrom(this.client.send('get_subtemplates', {}));
  }

  getSubTemplate(id: string) {
    return lastValueFrom(this.client.send('get_subtemplate', id));
  }

  updateSubTemplate(id: string, update: any) {
    return lastValueFrom(this.client.send('update_subtemplate', { id, update }));
  }

  deleteSubTemplate(id: string) {
    return lastValueFrom(this.client.send('delete_subtemplate', id));
  }

  // Documents
  createDocument(data: any) {
    return lastValueFrom(this.client.send('create_document', data));
  }

  getDocuments() {
    return lastValueFrom(this.client.send('get_documents', {}));
  }

  getDocument(id: string) {
    return lastValueFrom(this.client.send('get_document', id));
  }
 async updateDocument(id: string, update: Record<string, any>) {
    try {
      // Envoi du message au microservice
      const updatedDoc = await this.client
        .send('update_document', { id, update })
        .toPromise();

      if (!updatedDoc) {
        throw new NotFoundException(`Document ${id} non trouvé`);
      }

      return updatedDoc;
    } catch (err) {
      console.error('Erreur mise à jour document via microservice', err);
      throw err;
    }
  }


  deleteDocument(id: string) {
  return lastValueFrom(this.client.send('delete_document', id));
}

}

