import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  myAppVersionName: string = 'V-1.0.0';

  http = inject(HttpClient);

  getAdditionOfTwoNumbers(num1: number, num2: number): number {
    debugger;
    return num1 + num2;
  }

  getAllPhotos() {
    return this.http.get('https://jsonplaceholder.typicode.com/photos');
  }

  updatePhoto(photo: any) {
    return this.http.put('https://jsonplaceholder.typicode.com/photos/' + photo.id, photo);
  }
}
