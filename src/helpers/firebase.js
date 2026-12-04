import firebase from 'firebase/app';
import 'firebase/auth';
import 'firebase/database';

export const config = {
  apiKey: 'AIzaSyBS0BG6UMr_sfYHr0-CjCcKxMKwcOcCJKw',
  authDomain: 'mismith.firebaseapp.com',
  databaseURL: 'https://mismith.firebaseio.com',
  projectId: 'firebase-mismith',
};
export const idKey = '.key';

export { firebase };
export const firebaseApp = firebase.initializeApp(config);
firebaseApp.auth().tenantId = 'list-grouper-5qyxc';
export const db = firebaseApp.database().ref('list-grouper/data');
