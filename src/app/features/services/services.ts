import { Component } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { NzAnchorModule } from 'ng-zorro-antd/anchor';
import { NzGridModule } from 'ng-zorro-antd/grid';
import { NzIconModule } from 'ng-zorro-antd/icon';

@Component({
  imports: [
    TranslatePipe,
    NzAnchorModule,
    NzGridModule,
    NzIconModule
  ],
  selector: 'app-services',
  styleUrl: './services.less',
  templateUrl: './services.html',
})
export class Services {}
