import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { IpPoolService } from '../../../services/ipPool/ip-pool.service';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-ip-pool-add',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule, RouterLink],
  templateUrl: './ip-pool-add.component.html',
  styleUrl: './ip-pool-add.component.scss'
})
export class IpPoolAddComponent implements OnInit {
  ipPoolForm: FormGroup;
  isEditMode: boolean = false;
  itemId: any = '';

  constructor(private fb: FormBuilder, 
              private ipPoolServices: IpPoolService,
              private toastr: ToastrService,
              private router: Router,
              private route: ActivatedRoute
  ){
    this.ipPoolForm = this.fb.group({
      ipPoolName: ['', Validators.required],
      netMask: ['', Validators.required],
      nameServer1: ['', Validators.required],
      nameServer2: ['', Validators.required],
      serverId: ['', Validators.required],
      gateway: ['', Validators.required],
      vLanTag: ['', Validators.required],
      isRoutedNetwork: ['', Validators.required]
    });
  }

  ngOnInit(): void {
    this.route.paramMap.subscribe(param =>{
      const id = param.get('id');
      if(id)
      {
        this.isEditMode =  true;
        this.itemId = id;
        this.getIpPoolData(this.itemId);
      }
    }); 
  }

  onSubmit(): void{
    if(this.ipPoolForm.valid)
    {
      const data = {
        ...this.ipPoolForm.value,
        isActive: true,
        isDeleted: false
      };

      if(this.isEditMode && this.itemId)
      {
        this.ipPoolServices.updateIpPool(data).subscribe({
          next: () => {
            this.router.navigate(['/admin/ip_pool']);
            this.toastr.success('Data has been updated successfully', 'Success');
          },
          error: () => {
            this.toastr.error('Something went wrong updated time', 'Error');
          }
        });  
      }else{
        this.ipPoolServices.postIpPool(data).subscribe({
          next: (res) => {
            this.router.navigate(['/admin/ip_pool']);
            this.toastr.success('Data Successfully Submit.', 'Success', res);
          },
          error: (error) => {
            this.toastr.error('Something went wrong.', error);
          }
        });
      }

    }else{
       this.toastr.error('Failed to add Cloud Dedicated Machine. Please try again.');
       return;
    }
  }

  getIpPoolData(id: number): void {
    this.ipPoolServices.viewIpPoolById(id).subscribe({
      next: (res) => {
        this.ipPoolForm.patchValue(res);
      },
      error: (error) => {
        this.toastr.error('Error retriving ip pool data.', error);
      }
    });
  }
}
