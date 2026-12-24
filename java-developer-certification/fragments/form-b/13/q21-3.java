public class Main {
  public static void main(String[] args) {
    int days = 15;
    String s = "";
    if (days > 20)
      if (days > 30)
        s += "a";
    else
      s += "b";
    if (days > 10)
      s += "c";
    else if (days > 12)
      s += "d";
    System.out.println(s);
  }
}
