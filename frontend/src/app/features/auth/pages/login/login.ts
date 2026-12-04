import { Component } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { environment } from '../../../../../environments/environment';
import { AuthenticationInfo } from '../../../../shared/components/authentication-info/authentication-info';
import { BrandHeader } from '../../../../shared/components/brand-header/brand-header';
import { BrandPanel } from '../../../../shared/components/brand-panel/brand-panel';
import { FormHeader } from '../../../../shared/components/form-header/form-header';
import { HelpFooter } from '../../../../shared/components/help-footer/help-footer';

@Component({
  imports: [
    BrandHeader,
    FormHeader,
    AuthenticationInfo,
    HelpFooter,
    MatButtonModule,
    MatIconModule,
    BrandPanel,
  ],
  selector: 'app-login',
  styleUrl: './login.scss',
  templateUrl: './login.html',
})
export class Login {
  loginPath = `${environment.backendBaseUrl}${environment.backendVersion}${environment.backendAuthLoginPath}`;
}
