import { HttpClient } from '@angular/common/http';
import { Component, inject, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { UserService } from '../../services/user-service';
import { Alert } from '../../reusableComponent/alert/alert';
import { PhotoModel } from '../../models/model';

@Component({
  selector: 'app-photos',
  imports: [FormsModule, Alert],
  templateUrl: './photos.html',
  styleUrl: './photos.css',
})
export class Photos implements OnInit {
  photosList: PhotoModel[] = [];
  http = inject(HttpClient);

  userSrv = inject(UserService);

  newPhotos: any = {
    albumId: 0,
    id: 0,
    title: '',
    url: '',
    thumbnailUrl: '',
  };

  newPostPhotos: any = JSON.stringify(this.newPhotos);

  // constructor(private http: HttpClient) {}

  ngOnInit(): void {
    //debugger;
    this.getAllPhotos();
  }

  getAllPhotos() {
    this.userSrv.getAllPhotos().subscribe({
      next: (res: any) => {
        this.photosList = res;
      },
    });

    //debugger;
    // this.http.get('https://jsonplaceholder.typicode.com/photos').subscribe((result: any) => {
    //   //debugger;
    //   this.photosList = result;
    // });
  }

  onSavePhoto() {
    //debugger;
    this.http
      .post('https://jsonplaceholder.typicode.com/photos', this.newPostPhotos)
      .subscribe((response: any) => {
        console.log(response);
        alert('Photo saved successfully!');
        //debugger;
        this.getAllPhotos();
      });
  }

  onUpdatePhoto() {
    this.userSrv.updatePhoto(this.newPostPhotos).subscribe({
      next: (res: any) => {
        console.log(res);
        alert('Photo updated successfully!');
        //debugger;
        this.getAllPhotos();
      },
    });

    // this.http
    //   .put(
    //     'https://jsonplaceholder.typicode.com/photos/' + this.newPostPhotos.id,
    //     this.newPostPhotos,
    //   )
    //   .subscribe((response: any) => {
    //     console.log(response);
    //     alert('Photo saved successfully!');
    //     //debugger;
    //     this.getAllPhotos();
    //   });
  }

  onDelete(id: number) {
    const isDelete = confirm('are u sure u wanted to delete');
    if (isDelete == true) {
      this.http
        .delete('https://jsonplaceholder.typicode.com/photos/' + this.newPostPhotos.id)
        .subscribe((response: any) => {
          console.log(response);
          alert('Photo deleted successfully!');
          //debugger;
          this.getAllPhotos();
        });
    }
  }

  onEdit(data: any) {
    this.newPostPhotos = data;
  }
}
