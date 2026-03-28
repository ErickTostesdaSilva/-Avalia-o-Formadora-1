import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router'; // 1. IMPORTANTE PARA O BOTÃO VOLTAR

// Importamos o que usamos no HTML desta página
import {
  IonContent,
  IonHeader,
  IonTitle,
  IonToolbar,
  IonButton,
  IonIcon
} from '@ionic/angular/standalone';

// 2. IMPORTANTE PARA O ÍCONE DE VOLTAR
import { addIcons } from 'ionicons';
import { arrowBackOutline } from 'ionicons/icons';

@Component({
  selector: 'app-sobre',
  templateUrl: './sobre.page.html',
  styleUrls: ['./sobre.page.scss'],
  standalone: true,
  // Adicionamos aqui na lista de imports
  imports: [
    RouterModule, // 3. ADICIONE AQUI
    IonContent,
    IonHeader,
    IonTitle,
    IonToolbar,
    IonButton,
    IonIcon,
    CommonModule,
    FormsModule
  ]
})
export class SobrePage implements OnInit {

  constructor() {
    // 4. REGISTRA O ÍCONE DE VOLTAR
    addIcons({ arrowBackOutline });
  }

  ngOnInit() { }
}
