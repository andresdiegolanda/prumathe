public class Semicolon {
  public static void main(String[] args) {
    int turns = 0;
    for (int i = 0; i < 3; i++);
    {
      turns++;
    }
    System.out.println(turns);
  }
}
