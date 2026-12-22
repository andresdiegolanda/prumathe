import java.util.*;
import java.util.stream.*;

public class Primitives {
  public static void main(String[] args) {
    List<String> names = List.of("Emma", "Dune", "Faust");
    IntStream lengths = names.stream().mapToInt(String::length);
    System.out.println(lengths.sum());
    System.out.println(names.stream().mapToInt(String::length).average());
    System.out.println(names.stream().mapToInt(String::length).max().getAsInt());
    IntSummaryStatistics all = names.stream().mapToInt(String::length).summaryStatistics();
    System.out.println(all.getMin() + " " + all.getMax() + " " + all.getAverage() + " " + all.getCount());
    System.out.println(IntStream.range(0, 3).mapToObj(names::get).toList());
    System.out.println(IntStream.of(3, 1).boxed().sorted(Comparator.reverseOrder()).toList());
    System.out.println(IntStream.empty().sum() + " " + IntStream.empty().average());
  }
}
