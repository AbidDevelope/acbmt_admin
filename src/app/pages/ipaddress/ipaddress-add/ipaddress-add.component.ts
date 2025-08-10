import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { ToastrService } from 'ngx-toastr';
import { RouterLink, Router, ActivatedRoute } from '@angular/router';
import { FormGroup, FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
import { IPAddressService } from '../../../services/ipaddress/ipaddress.service';


@Component({
  selector: 'app-ipaddress-add',
  standalone: true,
  imports: [RouterLink, CommonModule, ReactiveFormsModule],
  templateUrl: './ipaddress-add.component.html',
  styleUrl: './ipaddress-add.component.scss'
})
export class IpaddressAddComponent implements OnInit{

  IPAddressForm: FormGroup;
  isEditMode: boolean = false;
  itemID: any = '';

  constructor(private fb: FormBuilder,
    private ipAddressService: IPAddressService,
    private router: Router,
    private toastr: ToastrService,
    private route: ActivatedRoute,
  ) {
    this.IPAddressForm = this.fb.group({
      name: ['', Validators.required],
      ipTypeId: ['', Validators.required],
      ipPoolId: ['', Validators.required],
      macAddress: ['', Validators.required],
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
    if (this.IPAddressForm.valid) {
      const data = {
        ...this.IPAddressForm.value,
        isActive: true,
        isDeleted: false,
      };

      console.log("form data:", this.IPAddressForm.value);
      this.ipAddressService.ipAddressPost(data).subscribe({
        next: (success) => {
          this.router.navigate(['admin/ipaddress']);
          this.toastr.success('IP Address Added Successfully', success);
        }
      })
    } else {
      console.error('Error occurred:');
      this.toastr.error('Failed to add IP Address. Please try again.');
      return;
    }
  }

}