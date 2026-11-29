#include <iostream>
using namespace std;
int k = 0;
int l = 1;
int p;
int print(int n){
  for (int i = 0; i < n; i++)
  {
    p = k+l;
    k++;
    l++;
  }
  
  
return p;

}


int main(){
  int n;
//cin>>n;
cout<<print(3);

return 0;
};