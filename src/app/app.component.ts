import { Component, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'TDFORMValidation';
  @ViewChild('form') form!: NgForm

  userObj = {
    username: 'Rohit Yewale',
    email: 'rohit@gmail.com',
    secretquestion: 'favbook',
    queanswer: 'Atomic Habits',
    Subscribe: true,
    macdevice: 'phone'
  }

  Add() {
    if (this.form.valid) {
      console.log(this.form.value)
      this.form.reset()
    }
    else {
      this.form.control.markAllAsTouched()
    }
  }

  onEdit(){
    this.form.form.patchValue(this.userObj)
  }
}
