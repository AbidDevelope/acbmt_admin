import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { ToastrService } from 'ngx-toastr';
import { RouterLink, Router, ActivatedRoute } from '@angular/router';
import { FormGroup, FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
import { CloudDedicatedMachineService } from '../../../services/cloudDedicatedMachine/cloud-dedicated-machine.service';


@Component({
  selector: 'app-cloud-dedicated-machine-add',
  standalone: true,
  imports: [RouterLink, CommonModule, ReactiveFormsModule],
  templateUrl: './cloud-dedicated-machine-add.component.html',
  styleUrl: './cloud-dedicated-machine-add.component.scss'
})
export class CloudDedicatedMachineAddComponent implements OnInit {

  cdMachineForm: FormGroup;
  isEditMode: boolean = false;
  itemID: any = '';

  constructor(private fb: FormBuilder,
    private cloudDedicatedMachineService: CloudDedicatedMachineService,
    private router: Router,
    private toastr: ToastrService,
    private route: ActivatedRoute,
  ) {
    this.cdMachineForm = this.fb.group({
      virtualizationSoftwareId: ['', Validators.required],
      softwareLicenseKey: ['', Validators.required],
      physicalServerId: ['', Validators.required],
      serverTypeId: ['', Validators.required],
      adminApiKey: ['', Validators.required],
      adminApiPass: ['', Validators.required],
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
    if (this.cdMachineForm.valid) {
      const data = {
        ...this.cdMachineForm.value,
        isActive: true,
        isDeleted: false,
      };

      console.log("form data:", this.cdMachineForm.value);
      this.cloudDedicatedMachineService.cloudDedicatedMachinePost(data).subscribe({
        next: (success) => {
          this.router.navigate(['admin/cloud-dedicated-machine']);
          this.toastr.success('Cloud Dedicated Machine Added Successfully', success);
        }
      })
    } else {
      console.error('Error occurred:');
      this.toastr.error('Failed to add Cloud Dedicated Machine. Please try again.');
      return;
    }
  }
}
