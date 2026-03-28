import { Component } from '@angular/core';
import { RouterModule } from '@angular/router'; // 1. IMPORTANTE PARA O BOTÃO
import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardSubtitle,
  IonCardContent,
  IonList,
  IonItem,
  IonLabel,
  IonButton,
  IonIcon
} from '@ionic/angular/standalone';

// 2. IMPORTANTE PARA OS ÍCONES
import { addIcons } from 'ionicons';
import { arrowForwardOutline } from 'ionicons/icons';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: true,
  imports: [
    RouterModule, // 3. ADICIONE AQUI
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonCard,
    IonCardHeader,
    IonCardTitle,
    IonCardSubtitle,
    IonCardContent,
    IonList,
    IonItem,
    IonLabel,
    IonButton,
    IonIcon
  ],
})
export class HomePage {
  constructor() {
    // 4. REGISTRA O ÍCONE PARA ELE APARECER
    addIcons({ arrowForwardOutline });
  }
}
