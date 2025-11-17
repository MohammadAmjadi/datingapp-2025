import { PaginatedResult } from './../../types/pagination';
import { Component, inject, OnInit, signal } from '@angular/core';
import { LikesService } from '../../core/services/likes-service';
import { LikesParams, Member } from '../../types/member';
import { MemberCard } from "../members/member-card/member-card";
import { Paginator } from "../../shared/paginator/paginator";

@Component({
  selector: 'app-lists',
  imports: [MemberCard, Paginator],
  templateUrl: './lists.html',
  styleUrl: './lists.css'
})
export class Lists implements OnInit {
  private likesService = inject(LikesService);
  protected paginatedResult = signal<PaginatedResult<Member> | null>(null);
  protected predicate = 'liked';
  protected likesParams = new LikesParams();

  tabs = [
    { label: 'Liked', value: 'liked' },
    { label: 'Liked me', value: 'likedBy' },
    { label: 'Mutual', value: 'mutual' }

  ]

  setPredicate(predicate: string) {
    if (this.predicate !== predicate){
      this.predicate = predicate;
      this.likesParams.predicate = predicate;
      this.likesParams.pageSize = 1;
      this.loadLikes();}
  }

  ngOnInit(): void {
    this.loadLikes();
  }

  loadLikes() {
    this.likesService.getLikes(this.likesParams).subscribe({
      next: members => this.paginatedResult.set(members)
    })
  }
  onPageChange(event: { pageNumber: number, pageSize: number }) {
    this.likesParams.pageSize = event.pageSize;
    this.likesParams.pageNumber = event.pageNumber;
    this.loadLikes();
  }

}
