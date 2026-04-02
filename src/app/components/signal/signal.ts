import { signal, Component } from '@angular/core';
import { TitleStrategy } from '@angular/router';

@Component({
  selector: 'app-signal',
  imports: [],
  templateUrl: './signal.html',
  styleUrl: './signal.css',
})
export class Signal {
  courseName: string = 'Angular signals';

  user = signal('dummy');

  admin = signal<string>('new admin');

  newAdmin = signal<string>('2 months');

  cityList = signal<string[]>(['pune', 'mumbai']);

  studentObj = signal<any>({
    name: 'aa',
    city: 'multan',
  });
  changeDuration() {
    this.courseName = 'new angular';
    this.newAdmin.set('3 months');
  }

  addCity(cityName: string) {
    //this.cityList.set([...this.cityList(), 'lahore']);
    // update

    this.cityList.update((old: string[]) => [...old, cityName]);
  }

  changeCity() {
    this.studentObj.update((oldObj: any) => ({
      ...oldObj,
      city: 'bhakkar',
    }));
  }
}

// signals are used when we needed to updata a specific ui
// there are two methods to chagne signal valuse
// set > is used to updated old value to new value.
// agr hami old value bhi consider krna he and uske sath new value bhi consider krna he update krna he value ko we use array / object.
// update > is used to update the value by considering old value and new value both. it takes a callback function as an argument and in that callback function we get the old value as an argument and we can return the new value by using that old value.
// purana data wese hi rahe ga new value add ho jae gi
