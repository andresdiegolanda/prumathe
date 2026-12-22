import java.util.ArrayList;
import java.util.List;

public class Keeps {
  static int limit = 21;

  public static void main(String[] args) {
    List<Runnable> tasks = new ArrayList<>();
    for (String name : List.of("Emma", "Bruno")) tasks.add(() -> System.out.println(name));
    int[] count = {0};
    tasks.add(() -> count[0]++);
    tasks.add(() -> System.out.println(count[0] + " " + limit));
    limit = 14;
    System.out.println("nothing has run yet");
    for (Runnable task : tasks) task.run();
  }
}
