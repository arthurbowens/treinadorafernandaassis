import { Component, isDevMode, signal } from '@angular/core';
import { Icon } from './icon';

interface Card {
  icon: string;
  title: string;
  text: string;
}

interface Testimonial {
  name: string;
  detail: string;
  text: string;
}

@Component({
  selector: 'app-root',
  imports: [Icon],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  // Número do WhatsApp da Fernanda, usado em todos os botões da página.
  private readonly phone = '5534999002730';

  protected readonly whatsapp = this.link(
    'Oi, Fernanda! Vim pela página e quero saber mais sobre o treino com método.',
  );
  protected readonly instagram = 'https://www.instagram.com/treinadora_fernandaassis/';

  protected readonly pains: Card[] = [
    {
      icon: 'scale',
      title: '“Eu faço tudo certo e não emagreço.”',
      text: 'Suar a camisa não é sinônimo de resultado. Sem progressão de carga e sem estratégia, o corpo não tem motivo para mudar.',
    },
    {
      icon: 'clock',
      title: '“Não tenho tempo.”',
      text: 'A gente não acha tempo, a gente cria tempo para o que é prioridade. Eu também tenho rotina corrida e faço questão de tirar tempo pra mim.',
    },
    {
      icon: 'heart',
      title: '“Tenho vergonha do meu corpo.”',
      text: 'Não precisa ter vergonha. Aqui ninguém julga: você começa de onde está, no seu ritmo, em boa companhia.',
    },
    {
      icon: 'pill',
      title: '“Uso Mounjaro e tenho medo de perder músculo.”',
      text: 'Perder peso não é só perder gordura. O treino de força é o que ajuda a preservar a massa muscular durante o processo.',
    },
  ];

  protected readonly method: Card[] = [
    {
      icon: 'target',
      title: 'Estratégia desenhada para o seu biotipo',
      text: 'Nada de treino fofo ou piloto automático. Seu treino é pensado para o seu objetivo: emagrecer, ganhar massa, força ou saúde.',
    },
    {
      icon: 'trending-up',
      title: 'Progressão de carga',
      text: 'Evolução planejada, treino a treino. É ela que transforma esforço em resultado de verdade.',
    },
    {
      icon: 'heart-pulse',
      title: 'Saúde de dentro pra fora',
      text: 'Estresse, sono, intestino, retenção, pele e mente também entram na conversa. Treinar vai muito além de levantar peso.',
    },
    {
      icon: 'sparkles',
      title: 'Constância, não perfeição',
      text: 'Não precisa ser perfeito, precisa ter constância. Eu te ajudo a manter o ritmo mesmo nas semanas difíceis.',
    },
  ];

  // Somente depoimentos reais, com autorização da aluna. Ex.:
  // { name: 'Nome', detail: 'Aluna do studio', text: 'O que ela escreveu.' },
  protected readonly testimonials: Testimonial[] = [];

  // TEXTOS FICTÍCIOS, só para visualizar o layout no `npm start`.
  // Não aparecem no site publicado. Depoimentos reais vão em `testimonials`.
  private readonly samples: Testimonial[] = isDevMode()
    ? [
        { name: 'Aluna 1', detail: 'Presencial', text: 'Eu achava que não tinha tempo. Hoje o treino é meu compromisso comigo, e saio de lá com outra disposição.' },
        { name: 'Aluna 2', detail: 'Presencial', text: 'Tinha vergonha de começar. Fui acolhida desde o primeiro dia, sem nenhum julgamento.' },
        { name: 'Aluna 3', detail: 'Online', text: 'Mesmo à distância, sinto que o treino foi pensado para mim. Sei o que fazer e por que estou fazendo.' },
        { name: 'Aluna 4', detail: 'Presencial', text: 'Antes eu treinava no piloto automático. Com estratégia, finalmente senti minha força evoluir.' },
        { name: 'Aluna 5', detail: 'Aluna 40+', text: 'Subir escada e carregar as compras ficou muito mais fácil. Me sinto dona do meu corpo de novo.' },
        { name: 'Aluna 6', detail: 'Turma da manhã', text: 'A turma da manhã é uma terapia: exercício, café e boas risadas. Começo o dia leve.' },
        { name: 'Aluna 7', detail: 'Online', text: 'Minha rotina é corrida e o plano se encaixou nela. Aprendi que constância vale mais que perfeição.' },
        { name: 'Aluna 8', detail: 'Aluna 40+', text: 'Voltei a me cuidar depois de anos. Estou dormindo melhor e com muito mais ânimo.' },
        { name: 'Aluna 9', detail: 'Presencial', text: 'A Fernanda corrige, acompanha e incentiva. Treino com segurança e confiança.' },
        { name: 'Aluna 10', detail: 'Presencial', text: 'O que mudou não foi só o corpo, foi a cabeça. Hoje eu gosto de treinar.' },
      ]
    : [];

  protected readonly isSample = this.testimonials.length === 0;
  protected readonly shownTestimonials = this.isSample ? this.samples : this.testimonials;

  protected readonly faq = [
    {
      q: 'Nunca treinei ou estou parada há muito tempo. Posso começar?',
      a: 'Pode, e é exatamente por isso que o treino é individualizado. Você começa no seu nível e evolui com segurança, sem julgamento.',
    },
    {
      q: 'Preciso ter 40 anos ou mais?',
      a: 'O trabalho é pensado principalmente para mulheres a partir dos 40, mas qualquer mulher que queira treinar com método é bem-vinda.',
    },
    {
      q: 'Como funciona o atendimento online?',
      a: 'Você faz parte do “time online” e recebe o treino estratégico no seu objetivo. Chame no WhatsApp e eu explico como funciona na prática.',
    },
    {
      q: 'Onde fica o studio e quais os horários e valores?',
      a: 'O Vida Ativa Studio Fitness fica em Campina Verde – MG. Também atendo na Academia da Saúde, pelas manhãs. Chame no WhatsApp para receber horários e valores.',
    },
    {
      q: 'Uso Mounjaro (ou similar). O treino ajuda?',
      a: 'Ajuda muito. O treino de força é importante para preservar músculo enquanto você emagrece. Vamos conversar sobre o seu caso.',
    },
  ];

  protected readonly menuOpen = signal(false);
  protected readonly links = [
    { label: 'Método', href: '#metodo' },
    { label: 'Studio', href: '#studio' },
    { label: 'Sobre', href: '#sobre' },
    { label: 'Dúvidas', href: '#duvidas' },
  ];

  protected readonly openFaq = signal<number | null>(0);

  protected toggleMenu(): void {
    this.menuOpen.update((v) => !v);
  }

  protected toggle(i: number): void {
    this.openFaq.update((cur) => (cur === i ? null : i));
  }

  private link(msg: string): string {
    return `https://wa.me/${this.phone}?text=${encodeURIComponent(msg)}`;
  }
}
