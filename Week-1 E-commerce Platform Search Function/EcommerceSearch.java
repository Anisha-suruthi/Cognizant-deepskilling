class Product{
    int PId;
    String Pname;
    String category;
    Product(int PId,String Pname,String category){
        this.PId=PId;
        this.Pname=Pname;
        this.category=category;
    }
    public String toString(){
        return PId+" "+Pname+" "+category;
    }
}
public class EcommerceSearch{
    public static Product LinearSearch(Product[] pr,int t){
        for(int i=0;i<pr.length;i++){
            if(pr[i].PId==t){
                return pr[i];
            }
        }
        return null;
    }
    public static Product Binarysearch(Product[] pr,int t){
        int l=0;
        int h=pr.length-1;
        while(l<=h){
            int mid=l+(h-l)/2;
            if(pr[mid].PId==t){
                return pr[mid];
            }
            else if(t<pr[mid].PId){
                h=mid-1;
            }
            else{
                l=mid+1;
            }
        }
        return null;
    }
    public static void main(String[] args){
        Product[] pr={
            new Product(101,"Laptop","Electronics"),
            new Product(102, "Phone", "Electronics"),
            new Product(103, "Shoes", "Fashion"),
            new Product(104, "Watch", "Accessories"),
            new Product(105, "Bag", "Fashion")
        };
        int t=104;
        Product p1=LinearSearch(pr,t);
        System.out.println("Linear search:");
        System.out.println(p1);
        Product p2=Binarysearch(pr,t);
        System.out.println("Binary search:");
        System.out.println(p2);
    }
}