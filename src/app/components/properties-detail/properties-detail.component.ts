import { Component, DestroyRef, inject, signal } from '@angular/core';
import { PropertiesGalleryComponent } from '../properties-gallery/properties-gallery.component';
import { PropertiesDescriptionComponent } from '../properties-description/properties-description.component';
import { PropertiesAmenitiesComponent } from '../properties-amenities/properties-amenities.component';
import { PropertiesOverviewStickyComponent } from '../properties-overview-sticky/properties-overview-sticky.component';
import { PropertiesMapComponent } from '../properties-map/properties-map.component';
import { RoomService } from '../../services/room.service';
import { ActivatedRoute } from '@angular/router';
import { Room } from '../../models/room';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { map, filter, tap, switchMap, catchError, of } from 'rxjs';


@Component({
  selector: 'app-properties-detail',
  imports: [PropertiesGalleryComponent,PropertiesDescriptionComponent,PropertiesAmenitiesComponent,PropertiesOverviewStickyComponent,PropertiesMapComponent],
  templateUrl: './properties-detail.component.html',
  styleUrl: './properties-detail.component.css'
})
export class PropertiesDetailComponent {
  private route = inject(ActivatedRoute);
  private roomService = inject(RoomService);
  private destroyRef = inject(DestroyRef);

  room = signal<Room | null>(null);
  loading = signal<boolean>(true);
  error = signal<string | null>(null);

  
  constructor() {
    this.route.paramMap
      .pipe(
        map(p => p.get('id')),
        filter((id): id is string => !!id),
        tap(() => { // side effect
          this.loading.set(true);
          this.error.set(null);
        }),
        switchMap(id =>
          this.roomService.getById(id).pipe(
            catchError(err => {
              this.error.set(err?.message ?? 'Failed to load room');
              return of(null);
            })
          )
        ),
        takeUntilDestroyed(this.destroyRef)
      )
      .subscribe(r => {
        this.room.set(r);
        this.loading.set(false);
      });
  }


}
