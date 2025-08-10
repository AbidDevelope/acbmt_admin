import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { DataCenterLocationService } from '../../../services/data-center-location/data-center-location.service';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';

interface Country {
  id: number;
  name: string;
}

interface State {
  id: number;
  name: string;
  countryId: number;
  createdDate?: string;
  updatedDate?: string;
  createdBy?: number;
  updatedBy?: number;
  isActive?: boolean;
  isDeleted?: boolean;
  deletedDate?: string | null;
  deletedBy?: number | null;
}

@Component({
  selector: 'app-add-data-center-location',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule, RouterLink],
  templateUrl: './add-data-center-location.component.html',
  styleUrl: './add-data-center-location.component.scss'
})


export class AddDataCenterLocationComponent implements OnInit {

  dataCenterLocationForm: FormGroup;
  allCountry: Country[] = [];
  allState: State[] = [];
  loading = false;
  isEditMode: boolean = false;
  id: any = '';

  constructor(private toastr: ToastrService,
    private dataCenterLocationService: DataCenterLocationService,
    private fb: FormBuilder,
    private router: Router,
    private route: ActivatedRoute
  ) {
    this.dataCenterLocationForm = this.fb.group({
      countryId: ['', Validators.required],
      stateId: ['', Validators.required],
      city: ['', [Validators.required]],
    });
  }


  ngOnInit(): void {
    this.loadCountries();
    this.route.paramMap.subscribe(params=> {
      const id = params.get('id');
      if(id)
      {
        this.isEditMode = true;
        this.id = +id;
        this.dataCenterLocationId(this.id);
      }
    })

    this.dataCenterLocationForm.get('countryId')?.valueChanges.subscribe(countryId => {
      if (countryId) {
        this.loadStates(countryId);
        this.dataCenterLocationForm.get('stateId')?.enable();
      } else {
        this.dataCenterLocationForm.get(' ')?.disable();
        this.dataCenterLocationForm.get('stateId')?.reset();
        this.allState = [];
      }
    });
  }

  loadCountries(): void {
    this.loading = true;
    this.dataCenterLocationService.getCountry().subscribe({
      next: (data) => {
        this.allCountry = data.model || [];
        this.loading = false;
      },
      error: (err) => {
        this.toastr.error('Error fetching countries', err);
        this.loading = false;
      },
    });
  }

  loadStates(countryId: number): void {
    this.loading = true;
    this.dataCenterLocationService.getState(countryId).subscribe({
      next: (res) => {
        this.allState = res || [];
        this.dataCenterLocationForm.get('stateId')?.setValue('');
        this.loading = false;
      },
      error: (err) => {
        this.toastr.error(`Error fetching states: ${err.message || err}`, 'Error');
        this.allState = [];
        this.dataCenterLocationForm.get('stateId')?.disable();
        this.loading = false;
      },
    });
  }

  addDataCenterLocation(): void {
    if (this.dataCenterLocationForm.valid) {
      const formData = {
         ...this.dataCenterLocationForm.value,
         id: this.id
      } 
      if (this.isEditMode && this.id) {
            this.dataCenterLocationService.update(formData).subscribe({
              next: (res) => {
                this.router.navigate(['/admin/data-center-location']);
                this.toastr.success('Data Updated successfully', res);
              },
              error: (err) => {
                this.toastr.error('something went wrong', err);
              }
            });
      } else {
        this.loading = true;
        const formData = this.dataCenterLocationForm.value;
        this.dataCenterLocationService.addDataCenterLocation(formData).subscribe({
          next: (res) => {
            this.router.navigate(['/admin/data-center-location']);
            this.toastr.success('Data center location added successfully!');
            this.dataCenterLocationForm.reset();
            this.allState = [];
            this.dataCenterLocationForm.get('stateId')?.disable();
            this.loading = false;
          },
          error: (err) => {
            this.toastr.error(`Error adding data center location: ${err.message || err}`, 'Error');
            this.loading = false;
          },
        });
      }

    } else {
      this.toastr.error('Please fill all required fields');
      this.dataCenterLocationForm.markAllAsTouched();
    }
  }

  dataCenterLocationId(id: number): void {
  this.dataCenterLocationService.getDataCenterLoactionById(id).subscribe({
    next: (res) => {
     
      this.dataCenterLocationForm.patchValue({
        countryId: res.countryId,
        city: res.city
      });

    
      this.dataCenterLocationService.getState(res.countryId).subscribe((states) => {
        this.allState = states;

        this.dataCenterLocationForm.patchValue({
          stateId: res.stateId
        });

        this.dataCenterLocationForm.get('stateId')?.enable();
      });
    },
    error: (err) => {
      this.toastr.error('Error occurred while fetching data', err);
    }
  });
}

}
