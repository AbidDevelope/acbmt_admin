import { Component, OnInit } from '@angular/core';
import { Router, RouterLink, RouterOutlet } from '@angular/router';
import { StateService } from '../../../services/state/state.service';
import { ToastrService } from 'ngx-toastr';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-state-add',
  standalone: true,
  imports: [RouterOutlet, RouterLink, CommonModule, ReactiveFormsModule],
  templateUrl: './state-add.component.html',
  styleUrl: './state-add.component.scss'
})
export class StateAddComponent implements OnInit {

  stateForm: FormGroup;

  constructor(private fb: FormBuilder,
              private __stateServices: StateService,
              private toastr: ToastrService,
              private router: Router) {
    this.stateForm = this.fb.group({
        name: ['', Validators.required],
        countryId: ['', Validators.required]
    });
  }

  allCountry: any[] = [];

  ngOnInit(): void {
    this.getCountry();
  }


  getCountry(): void{
     this.__stateServices.getCountry().subscribe({
      next: (success) => {
        this.allCountry = success.model;
      },
      error: (error) => {
        this.toastr.error('error occured whiile fetching data', error);
      }
     });
  }

  addState(): void{
   if(this.stateForm.valid) {
    const stateFormValue = this.stateForm.value;
      this.__stateServices.postState(stateFormValue).subscribe({
        next: (success) => {
          this.router.navigate(['/admin/state']);
          this.stateForm.reset();
          this.toastr.success('State is submitted successfully.', 'Success', success);
        },
        error: (error) => {
          this.toastr.error('error occured while submitted data', 'Error', error);
        }
      });
   }else{
    this.toastr.error('error occured while form', 'Error');
   }
  }
}
