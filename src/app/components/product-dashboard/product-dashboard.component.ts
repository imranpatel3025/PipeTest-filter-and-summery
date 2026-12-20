import { Component, OnInit } from '@angular/core';
import { Iproduct } from 'src/app/model/product';
import { ProductService } from 'src/app/Service/product.service';

@Component({
  selector: 'app-product-dashboard',
  templateUrl: './product-dashboard.component.html',
  styleUrls: ['./product-dashboard.component.scss']
})
export class ProductDashboardComponent implements OnInit {

  constructor(private _productsService: ProductService) { }

  searchValue: string = ''
  filterCategory: string[] = []

  selectCategory: string = ''

  description: string = 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Amet ipsam sint dolore labore, nulla laudantium accusamus tempora. Ipsam explicabo animi quis aperiam officiis consectetur ipsum nam, deserunt dolores accusantium hic. Lorem, ipsum dolor sit amet consectetur adipisicing elit. Tenetur, architecto eveniet sapiente, illo id ipsa temporibus nemo in labore beatae laborum natus. Voluptate culpa impedit quod odit vel dolorem laborum?'


  ngOnInit(): void {

    this.filterCategory = [
      ...new Set(this.productsData.map(c => c.category))
    ]
    

  }

  productsData : Array<Iproduct>= this._productsService.fetchProducts()


  onSearch(eve: Event){
    let val = (eve.target as HTMLInputElement).value.toLowerCase()
    console.log(val);
    this.searchValue = val
  }

  onSelectCategory(eve : Event){
    let val = (eve.target as HTMLSelectElement).value
    // console.log(val);

    this.selectCategory = val
  }


}
