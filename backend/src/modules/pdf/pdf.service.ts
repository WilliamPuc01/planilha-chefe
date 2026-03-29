// src/modules/pdf/pdf.service.ts

import { Injectable, Logger } from '@nestjs/common';
import type { FichaTecnicaDocument } from '../technical-sheets/schemas/ficha-tecnica.schema';

@Injectable()
export class PdfService {
  private readonly logger = new Logger(PdfService.name);

  async gerarPdf(ficha: FichaTecnicaDocument): Promise<Buffer> {
    this.logger.log(`[PdfService] Gerando PDF para: "${ficha.nomePreparacao}"`);

    // eslint-disable-next-line @typescript-eslint/no-var-requires
    const PDFDocument = require('pdfkit');

    const buffer = await new Promise<Buffer>((resolve, reject) => {
      const chunks: Buffer[] = [];
      const doc = new PDFDocument({ margin: 50, size: 'A4' });

      doc.on('data',  (chunk: Buffer) => chunks.push(chunk));
      doc.on('end',   () => resolve(Buffer.concat(chunks)));
      doc.on('error', reject);

      this.renderDoc(doc, ficha);
      doc.end();
    });

    this.logger.log(`[PdfService] PDF gerado. Tamanho: ${buffer.length} bytes`);
    return buffer;
  }

  // ─── Renderização do documento ────────────────────────────────

  private renderDoc(doc: any, ficha: FichaTecnicaDocument) {
    const COR_PRIMARIA  = '#c4204f';
    const COR_TEXTO     = '#1e1221';
    const COR_SUAVE     = '#9c7488';
    const COR_FUNDO     = '#fff5f8';
    const LARGURA       = 495; // 595 - 50*2 margins
    const dataFormatada = new Date().toLocaleDateString('pt-BR', {
      day: '2-digit', month: 'long', year: 'numeric',
    });
    const idCurto = String((ficha as any)._id).slice(-8).toUpperCase();
    const responsaveis = (ficha.profissionaisResponsaveis ?? []).join(', ') || 'A preencher';

    // ── Cabeçalho ───────────────────────────────────────────────

    // Fundo do cabeçalho
    doc.rect(0, 0, 595, 90).fill('#2a0d1e');

    // Logo / nome
    doc.fillColor('#f95d8c').fontSize(22).font('Helvetica-Bold')
      .text('FichaChef', 50, 28);

    doc.fillColor('rgba(255,255,255,0.55)').fontSize(9).font('Helvetica')
      .text('Sistema de Fichas Técnicas para Gastronomia', 50, 54);

    // Info direita
    doc.fillColor('rgba(255,255,255,0.5)').fontSize(9)
      .text(`Data: ${dataFormatada}`, 350, 28, { align: 'right', width: 195 })
      .text(`Código: ${idCurto}`,     350, 42, { align: 'right', width: 195 });

    // Tag tipo
    const tipoTxt = ficha.tipo === 'automatica' ? 'GERADA POR IA' : 'CRIADA MANUALMENTE';
    doc.fillColor('#f95d8c').fontSize(8).font('Helvetica-Bold')
      .text(tipoTxt, 350, 60, { align: 'right', width: 195 });

    doc.y = 110;

    // ── Título da ficha ─────────────────────────────────────────

    doc.rect(50, doc.y, LARGURA, ficha.categoria ? 72 : 56).fill(COR_FUNDO);

    doc.fillColor(COR_SUAVE).fontSize(8).font('Helvetica-Bold')
      .text('FICHA TÉCNICA DE PREPARAÇÃO', 66, doc.y + 12);

    doc.fillColor(COR_TEXTO).fontSize(20).font('Helvetica-Bold')
      .text(ficha.nomePreparacao, 66, doc.y + 24, { width: LARGURA - 32 });

    if (ficha.categoria) {
      doc.fillColor(COR_PRIMARIA).fontSize(10).font('Helvetica')
        .text(ficha.categoria, 66, doc.y + 46);
    }

    doc.y = doc.y + (ficha.categoria ? 82 : 66);

    // ── Linha separadora ────────────────────────────────────────
    this.linha(doc, COR_PRIMARIA, 2);
    doc.moveDown(0.6);

    // ── Responsáveis ────────────────────────────────────────────
    this.secaoTitulo(doc, 'PROFISSIONAIS RESPONSÁVEIS', COR_PRIMARIA, COR_SUAVE);
    doc.fillColor(COR_TEXTO).fontSize(11).font('Helvetica')
      .text(responsaveis, { width: LARGURA });
    doc.moveDown(0.8);

    // ── Rendimento ──────────────────────────────────────────────
    this.secaoTitulo(doc, 'RENDIMENTO', COR_PRIMARIA, COR_SUAVE);

    const boxY  = doc.y;
    const boxW  = (LARGURA - 10) / 2;

    // Box rendimento total
    doc.rect(50, boxY, boxW, 50).fill(COR_FUNDO);
    doc.fillColor(COR_SUAVE).fontSize(8).font('Helvetica-Bold')
      .text('RENDIMENTO TOTAL', 58, boxY + 10, { width: boxW - 16, align: 'center' });
    doc.fillColor(COR_TEXTO).fontSize(16).font('Helvetica-Bold')
      .text(ficha.rendimentoTotal || '—', 58, boxY + 24, { width: boxW - 16, align: 'center' });

    // Box rendimento por porção
    const box2X = 50 + boxW + 10;
    doc.rect(box2X, boxY, boxW, 50).fill(COR_FUNDO);
    doc.fillColor(COR_SUAVE).fontSize(8).font('Helvetica-Bold')
      .text('RENDIMENTO POR PORÇÃO', box2X + 8, boxY + 10, { width: boxW - 16, align: 'center' });
    doc.fillColor(COR_TEXTO).fontSize(16).font('Helvetica-Bold')
      .text(ficha.rendimentoPorPorcao || '—', box2X + 8, boxY + 24, { width: boxW - 16, align: 'center' });

    doc.y = boxY + 60;
    doc.moveDown(0.4);

    // ── Insumos ─────────────────────────────────────────────────
    this.secaoTitulo(doc, 'INSUMOS / INGREDIENTES', COR_PRIMARIA, COR_SUAVE);

    if ((ficha.insumos ?? []).length > 0) {
      // Cabeçalho da tabela
      const colW = [LARGURA * 0.35, 70, 60, 80, 80];
      const cols = ['Insumo', 'Quantidade', 'Unidade', 'Custo Unit.', 'Custo Total'];
      const thY  = doc.y;

      doc.rect(50, thY, LARGURA, 22).fill('#f0d8e4');
      let cx = 50;
      cols.forEach((col, i) => {
        doc.fillColor(COR_SUAVE).fontSize(8).font('Helvetica-Bold')
          .text(col, cx + 4, thY + 7, { width: colW[i] - 8, align: i > 0 ? 'right' : 'left' });
        cx += colW[i];
      });

      doc.y = thY + 22;

      // Linhas da tabela
      ficha.insumos.forEach((ins, idx) => {
        // quebra de página se necessário
        if (doc.y > 720) {
          doc.addPage();
          doc.y = 50;
        }

        const rowY = doc.y;
        const bg   = idx % 2 === 0 ? '#ffffff' : '#fff8fb';
        doc.rect(50, rowY, LARGURA, 20).fill(bg);

        let rx = 50;
        const rowData = [
          ins.nome,
          String(ins.quantidade ?? 0),
          ins.unidade ?? '',
          `R$${Number(ins.custoUnitario ?? 0).toFixed(2)}`,
          `R$${Number(ins.custoTotal ?? 0).toFixed(2)}`,
        ];

        rowData.forEach((val, i) => {
          const isCusto = i === 4;
          doc.fillColor(isCusto ? COR_PRIMARIA : COR_TEXTO)
            .fontSize(9)
            .font(i === 0 ? 'Helvetica-Bold' : 'Helvetica')
            .text(val, rx + 4, rowY + 5, { width: colW[i] - 8, align: i > 0 ? 'right' : 'left' });
          rx += colW[i];
        });

        doc.y = rowY + 20;
      });

      doc.moveDown(0.4);
    } else {
      doc.fillColor(COR_SUAVE).fontSize(10).font('Helvetica')
        .text('Nenhum insumo cadastrado.', { width: LARGURA });
      doc.moveDown(0.4);
    }

    // ── Modo de preparo ─────────────────────────────────────────
    this.secaoTitulo(doc, 'MODO DE PREPARO', COR_PRIMARIA, COR_SUAVE);

    if ((ficha.modoPreparo ?? []).length > 0) {
      ficha.modoPreparo.forEach((passo, i) => {
        if (doc.y > 700) { doc.addPage(); doc.y = 50; }

        const stepY = doc.y;

        // Número do passo
        doc.rect(50, stepY, 22, 22).fill(COR_PRIMARIA);
        doc.fillColor('#ffffff').fontSize(10).font('Helvetica-Bold')
          .text(String(i + 1), 50, stepY + 5, { width: 22, align: 'center' });

        // Texto do passo
        doc.fillColor(COR_TEXTO).fontSize(10).font('Helvetica')
          .text(passo, 80, stepY + 4, { width: LARGURA - 30 });

        doc.y = Math.max(doc.y, stepY + 26);
        doc.moveDown(0.3);
      });

      doc.moveDown(0.4);
    } else {
      doc.fillColor(COR_SUAVE).fontSize(10).font('Helvetica')
        .text('Modo de preparo não cadastrado.', { width: LARGURA });
      doc.moveDown(0.4);
    }

    // ── Observações ─────────────────────────────────────────────
    if (ficha.observacoes) {
      if (doc.y > 680) { doc.addPage(); doc.y = 50; }

      this.secaoTitulo(doc, 'OBSERVAÇÕES', '#b07800', '#b07800');
      doc.rect(50, doc.y, LARGURA, 4).fill('#fff8e1');
      doc.fillColor('#7a5500').fontSize(10).font('Helvetica')
        .text(ficha.observacoes, 50, doc.y + 4, { width: LARGURA });
      doc.moveDown(0.6);
    }

    // ── Rodapé ──────────────────────────────────────────────────
    const footerY = 800;
    doc.rect(0, footerY, 595, 42).fill('#2a0d1e');
    doc.fillColor('rgba(255,255,255,0.4)').fontSize(8).font('Helvetica')
      .text('FichaChef · Sistema de Fichas Técnicas para Gastronomia', 50, footerY + 14)
      .text(`Gerado em ${new Date().toLocaleDateString('pt-BR')}`, 350, footerY + 14, { align: 'right', width: 195 });
  }

  // ── Helpers ────────────────────────────────────────────────────

  private secaoTitulo(doc: any, titulo: string, cor: string, corLinha: string) {
    doc.fillColor(cor).fontSize(8).font('Helvetica-Bold').text(titulo);
    doc.moveDown(0.15);
    this.linha(doc, corLinha, 0.5);
    doc.moveDown(0.4);
  }

  private linha(doc: any, cor: string, espessura: number) {
    doc.moveTo(50, doc.y)
      .lineTo(545, doc.y)
      .strokeColor(cor)
      .lineWidth(espessura)
      .stroke();
    doc.moveDown(0.1);
  }
}