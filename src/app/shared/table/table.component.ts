import { Component, Input, ContentChild, TemplateRef  } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-table',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './table.component.html',
  styleUrl: './table.component.scss'
})
export class TableComponent {
  @Input() tableData: any[] = [];
  @Input() tableColumns: { key: string, label: string }[] = [];

  @ContentChild(TemplateRef, { static: false }) contentTemplate!: TemplateRef<any>;
}
