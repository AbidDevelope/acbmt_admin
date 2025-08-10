import { Component, OnDestroy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, Router,  RouterOutlet } from '@angular/router';
import { ProcessorService } from '../../services/processor/processor.service';
import { TableComponent } from '../../shared/table/table.component';
import { ToastrService } from 'ngx-toastr';


@Component({
  selector: 'app-processor',
  standalone: true,
  imports: [CommonModule, RouterOutlet, RouterLink, TableComponent],
  templateUrl: './processor.component.html',
  styleUrls: ['./processor.component.scss']
})

export class ProcessorComponent implements OnInit {
  tableData: any[] = []; 
  tableColumns: { key: string, label: string } [] = [
    { key: 'id', label: 'Sr. No' },
    { key: 'core', label: 'Core' },
    { key: 'family', label: 'family' },
    { key: 'thread', label: 'Thread' },
    { key: 'model', label: 'Model' },
    { key: 'frequency', label: 'Frequency' },
    { key: 'isActive', label: 'Status' },
    { key: 'actions', label: 'Actions' }
  ];


  selectedProcessor: any; 

  constructor(private _processorService: ProcessorService, 
    private router: Router,
    private toastr: ToastrService) {}

  ngOnInit(): void {
    this.getProcessors();
  }

  getProcessors(): void {
    this._processorService.getProcessors().subscribe(response => {
      this.tableData = response.model; 
    });
  }

  getProcessorById(id: number): void {
     this.router.navigate([`/admin/processor/edit/${id}`]);
  }

  viewProcessorDetails(row: any, id: number): void {
    this._processorService.getProcessorById(id).subscribe({
      next: (response) => {
        this.selectedProcessor = response;
      },
      error: (error) => {
        this.toastr.error('Error fetching processor details', 'error', error);
      }
    });
  }

  deleteProcessor(processorId: number): void {
    this._processorService.deleteProcessor(processorId).subscribe({
      next: (response) => {
        this.toastr.success('Processor deleted successfully.', 'Success', response);
        this.getProcessors();
      },
      error: (error) => {
        this.toastr.error('Error occurred while deleting processor.', 'Error', error);
      }
    });
  }
}
