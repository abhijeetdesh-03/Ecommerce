import { Component, OnInit, ChangeDetectorRef, inject } from '@angular/core';
import { Loader as LoaderService } from '../../services/loader/loader';

@Component({
  selector: 'app-loader',
  standalone: false,
  templateUrl: './loader.html',
  styleUrl: './loader.scss',
})
export class Loader implements OnInit {
  isLoading = false;

  private loaderService = inject(LoaderService);
  private cdr = inject(ChangeDetectorRef);

  ngOnInit(): void {
    this.loaderService.loading$.subscribe(
      (loading: boolean) => {
        setTimeout(() => {
          this.isLoading = loading;
          this.cdr.detectChanges();
        });
      }
    );
  }
}
