import { Body, Controller, Get, Param, Post, Put, Delete, UseGuards, Req, Patch } from '@nestjs/common';
import { DocumentsService } from './documents.service';
import { CreateDocumentDto } from './dto/document.dto/create-document.dto';
import { CreateTemplateDto } from './dto/template.dto/create-template.dto';
import { CreateSubTemplateDto } from './dto/subtemplate.dto/create-subtemplate.dto';
import { UpdateSubTemplateDto } from './dto/subtemplate.dto/update-subtemplate.dto';
import { AccessTokenGuard } from 'src/auth/guard/access-token.guard';


@Controller()
export class DocumentsController {
  constructor(private readonly documentsService: DocumentsService) {}

  // Templates
  @Post('templates')
  createTemplate(@Body() body: CreateTemplateDto) {
    return this.documentsService.createTemplate(body);
  }

  @Get('templates')
  getTemplates() {
    return this.documentsService.getTemplates();
  }

  // SubTemplates
  @Post('subtemplates')
  createSubTemplate(@Body() body: CreateSubTemplateDto) {
    return this.documentsService.createSubTemplate(body);
  }

  @Get('subtemplates')
  getSubTemplates() {
    return this.documentsService.getSubTemplates();
  }

  @Get('subtemplates/:id')
  getSubTemplate(@Param('id') id: string) {
    return this.documentsService.getSubTemplate(id);
  }

  @Put('subtemplates/:id')
  updateSubTemplate(@Param('id') id: string, @Body() body: UpdateSubTemplateDto) {
    return this.documentsService.updateSubTemplate(id, body);
  }

  @Delete('subtemplates/:id')
  deleteSubTemplate(@Param('id') id: string) {
    return this.documentsService.deleteSubTemplate(id);
  }

  // Documents
  @Post('documents')
  @UseGuards(AccessTokenGuard)
  createDocument(@Body() body: CreateDocumentDto, @Req() req: any) {
  const userId = req.user.id;
  return this.documentsService.createDocument({ ...body, userId });
  }


  @Get('documents')
  getDocuments() {
    return this.documentsService.getDocuments();
  }

  @Get('documents/:id')
  getDocument(@Param('id') id: string) {
    return this.documentsService.getDocument(id);
  }
  @Patch('documents/:id')
@UseGuards(AccessTokenGuard)
async updateDocument(
    @Param('id') id: string,
    @Body() update: Record<string, any>,
  ) {
    return this.documentsService.updateDocument(id, update);
  }

  @Delete('documents/:id')
@UseGuards(AccessTokenGuard)
deleteDocument(@Param('id') id: string, @Req() req: any) {
  // Optionnel : vérifier que le userId correspond à req.user.id
  return this.documentsService.deleteDocument(id);
}




}
