import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, Router, ActivatedRoute } from '@angular/router';
import { FormGroup, ReactiveFormsModule, Validators, FormBuilder } from '@angular/forms';
import { ServerTypeService } from '../../../services/server-type/server-type.service';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-server-type-add',
  standalone: true,
  imports: [RouterLink, CommonModule, ReactiveFormsModule],
  templateUrl: './server-type-add.component.html',
  styleUrl: './server-type-add.component.scss' 
})
export class ServerTypeAddComponent implements OnInit {

  serverTypeForm: FormGroup;
  isEditMode: boolean = false;
  serverTypeId: any = '';
  
  constructor(private fb: FormBuilder,
    private serverTypeService: ServerTypeService,
    private router: Router,
    private toastr: ToastrService,
    private route: ActivatedRoute
  ){
    this.serverTypeForm = this.fb.group({
      name: ['', Validators.required],
    });
  }

  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      const id = params.get('id');
      if(id) {
        this.isEditMode = true;
        this.serverTypeId = id;
        this.getValueServerType(this.serverTypeId);
      }
    });
  }

  onSubmit(): void {
    if(this.serverTypeForm.valid) {
      const data = {
        ...this.serverTypeForm.value,
        isActive: true,
        isDeleted: false,
      }
      if(!this.isEditMode && !this.serverTypeId) {
        this.serverTypeService.postServerType(data).subscribe({
          next: () => {
            this.router.navigate(['admin/server-type']);
            this.toastr.success('Server Type Data successfully Added.', 'Success'); 
          },
          error: () => {
            this.toastr.error('Failed to add server type data', 'Error'); 
          }
        });
      } else {
        this.serverTypeService.updateServerType(this.serverTypeId, this.serverTypeForm.value).subscribe({
          next: () => {
            this.toastr.success('Your data has been updated successfully', 'Success'); 
            this.router.navigate(['/admin/server-type']);
          },
          error: () => {
            this.toastr.error('Something went wrong', 'Error');
          }
        });
      }
    } else {
      console.log('Form is invalid');
    }
  }

  getValueServerType(id: number): void {
    this.serverTypeService.viewServerTypeById(id).subscribe({
      next: (res) => {
        this.serverTypeForm.patchValue(res);
      },
      error: (error) => {
        console.log('Error retrieving server type data', error);
      }
    });
  }
}
