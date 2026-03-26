import { IonList, IonItem, IonToggle } from '@ionic/react';
import './ExploreContainer.css';

interface ContainerProps { }

const ExploreContainer: React.FC<ContainerProps> = () => {
return (
  <div id="container">
    <IonList>
      <IonItem>
        <IonToggle>Receive Push Notifications</IonToggle>
      </IonItem>
      <IonItem>
        <IonToggle>Receive Emails</IonToggle>
      </IonItem>
      <IonItem>
        <IonToggle>Receive Text Messages</IonToggle>
      </IonItem>
    </IonList>
  </div>
);
};

export default ExploreContainer;
