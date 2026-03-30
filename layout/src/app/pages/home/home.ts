import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-home',
  imports: [CommonModule],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  requisicao=[
    {
      tecnologia:'HTML',
      descricao:'é a estrutura da página. Ele organiza o conteúdo, como textos, imagens, links e botões. Pense nele como o “esqueleto” do site.',
    },
    {
      tecnologia:'CSS',
      descricao:'é o estilo da página. Define cores, fontes, tamanhos, espaçamentos e o layout. É o que deixa o site bonito, como a “aparência”.',
    },
    {
      tecnologia:'JavaScript',
      descricao:'é a parte interativa. Permite criar funcionalidades dinâmicas, como animações, validação de formulários e respostas a cliques. É o “comportamento” do site.',
    }
  ];
}
