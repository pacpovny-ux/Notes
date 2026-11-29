#include <iostream>
#include <string>
using namespace std;
class calculator
{
protected:
    int a, b;

public:
char s;
    void add(void)
    {
        cout << a + b;
    }
    void substract(void)
    {
        cout << a - b;
    }
    void multiply(void)
    {
        cout << a * b;
    }
    void divide(void)
    {
        cout << a / b;
    }
};
class hybrid : public calculator
{
public:
    void display()
    {
        
        cout << " Enter your first number" << endl;
        cin >> a;
        cout << "Enter your operator" << endl;
        
        cin >> s;
        cout << "Enter you second number" << endl;
        cin >> b;
       
    }
    void ac(){
        
         if (s == '+')
        {
             add();
        }
         if (s == '-')
        {
             substract();
        }
         if (s == '*')
        {
             multiply();
        }
         
            if(s == '/')
            {
                 divide();
            }

    }
};

int main()
{
    hybrid h;
    h.display();
    h.ac();

    return 0;
}