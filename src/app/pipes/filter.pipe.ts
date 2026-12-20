import { Pipe, PipeTransform } from '@angular/core';
import { Iproduct } from '../model/product';

@Pipe({
  name: 'filter'
})
export class FilterPipe implements PipeTransform {

  transform(value: Iproduct[], searchValue: string, selectCategory: string) {
      if(!searchValue && !selectCategory){
        return value
      }else if(!searchValue && selectCategory){
       return value.filter(c => c.category == selectCategory)        
      }
      else if(searchValue && selectCategory){
       return value.filter(p => p.name.toLowerCase().includes(searchValue) && p.category === selectCategory)
      }

      value = value.filter(p => p.name.toLowerCase().includes(searchValue))
      return value

  }

}
