import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { ToastrService } from 'ngx-toastr';
import { RouterLink, Router, ActivatedRoute } from '@angular/router';
import { FormGroup, FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
import { VirtualCloudTemplatesService } from '../../../services/virtualCloudTemplates/virtual-cloud-templates.service';

@Component({
  selector: 'app-virtual-cloud-templates-add',
  standalone: true,
  imports: [RouterLink, CommonModule, ReactiveFormsModule],
  templateUrl: './virtual-cloud-templates-add.component.html',
  styleUrl: './virtual-cloud-templates-add.component.scss'
})
export class VirtualCloudTemplatesAddComponent implements OnInit {

  vctForm: FormGroup;
  isEditMode: boolean = false;
  itemID: any = '';

  constructor(private fb: FormBuilder,
    private virtualCloudTemplatesService: VirtualCloudTemplatesService,
    private router: Router,
    private toastr: ToastrService,
    private route: ActivatedRoute,
  ) {
    this.vctForm = this.fb.group({
      ram: ['', Validators.required],
      cpu: ['', Validators.required],
      storage: ['', Validators.required],
    });
  }

  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      const id = params.get('id');
      if (id) {
        this.isEditMode = true;
        this.itemID = id;
      }
    });
  }

  onSubmit(): void {
    if (this.vctForm.valid) {
      const data = {
        ...this.vctForm.value,
        isActive: true,
        isDeleted: false,
      };

      console.log("form data:", this.vctForm.value);
      this.virtualCloudTemplatesService.virtualCloudTemplatesPost(data).subscribe({
        next: (success) => {
          this.router.navigate(['admin/virtual-cloud-templates']);
          this.toastr.success('Virtual Cloud Templates Added Successfully', success);
        }
      })
    } else {
      console.error('Error occurred:');
      this.toastr.error('Failed to add Virtual Cloud Templates. Please try again.');
      return;
    }
  }
}
