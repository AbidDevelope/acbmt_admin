import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { DomainService } from '../../services/domain/domain.service';
import { ToastrService } from 'ngx-toastr';
import { RouterLink } from '@angular/router';
import { TableComponent } from '../../shared/table/table.component';

@Component({
  selector: 'app-domain',
  standalone: true,
  imports: [CommonModule, RouterLink, TableComponent],
  templateUrl: './domain.component.html',
  styleUrl: './domain.component.scss'
})
export class DomainComponent implements OnInit {

  constructor(private domainServices: DomainService, private toastr: ToastrService) {}
 
  tableData: any[] = [];

  tableColumns: { key: string, label: string }[] = [
    { key: 'id', label: 'Sr.No' },
    { key: 'tld', label: 'TLD' },
    { key: 'eligibility_required', label: 'Eligibility'},
    { key: 'isActive', label: 'Status' },
    { key: 'actions', label: 'Action' }
  ];

  ngOnInit(): void {
    this.getDomain();
  }


  getDomain(): void {
      this.domainServices.getDomain().subscribe({
        next: (success) => {
          this.tableData = success.model;
        },
        error: (error) => {
          this.toastr.error('error occured while fetching data', 'Error', error);
        }
      });
  }

  togglePrice(domain: any): void {
    domain.show = !domain.show;
  }
}
