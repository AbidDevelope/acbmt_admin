import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterOutlet, Router } from '@angular/router';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CountryService } from '../../../services/country/country.service';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-country-add',
  standalone: true,
  imports: [RouterOutlet, RouterLink, ReactiveFormsModule, CommonModule],
  templateUrl: './country-add.component.html',
  styleUrl: './country-add.component.scss'
})
export class CountryAddComponent {

  countryForm: FormGroup;

  constructor(private fb: FormBuilder,
              private __countryServices: CountryService,
              private toastr: ToastrService,
              private router: Router) 
              {
    this.countryForm = this.fb.group({
      name: ['', [Validators.required]],
      countryCode: ['', [Validators.required]],
      isoCode: ['', [Validators.required]],
    });
  }

  addCountry(): void {
    if (this.countryForm.valid) {
      const countryData = {
        ...this.countryForm.value,
        isActive: true,
        isDeleted: false,
      };
      this.__countryServices.postCountry(countryData).subscribe({
        next: (success) => {
           this.router.navigate(['/admin/country']);
           this.countryForm.reset();
           this.toastr.success('Country has been submitted successfully.', 'Success', success);
        }
      });
    } else {
      this.toastr.error('form is not valid', 'Error');
    }
  }
}
