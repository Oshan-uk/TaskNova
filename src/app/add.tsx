import { Ionicons } from '@expo/vector-icons';
import DateTimePicker, {
  DateTimePickerChangeEvent,
} from '@react-native-community/datetimepicker';
import { useCallback, useEffect, useState } from 'react';
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import {
  useFocusEffect,
  useLocalSearchParams,
  useRouter,
} from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTaskNovaTheme } from '@/contexts/theme-context';
import {
  createTask,
  getTasks,
  updateTask,
  type TaskInput,
} from '@/services/task.service';

const categories = [
  'Personal',
  'Work',
  'Study',
  'Health',
  'Shopping',
  'Other',
];

const priorities = [
  { label: 'Low', icon: 'arrow-down-outline' as const },
  { label: 'Medium', icon: 'remove-outline' as const },
  { label: 'High', icon: 'arrow-up-outline' as const },
];

const dueDateOptions = [
  { label: 'Today', days: 0 },
  { label: 'Tomorrow', days: 1 },
  { label: 'Next Week', days: 7 },
];

export default function AddScreen() {
  const { colors, theme } = useTaskNovaTheme();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id?: string }>();

  const isDark = theme === 'dark';
  const isEditing = Boolean(id);

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('Personal');
  const [priority, setPriority] = useState('Medium');
  const [dueDate, setDueDate] = useState<Date | null>(null);
  const [dueTime, setDueTime] = useState(() => {
    const time = new Date();
    time.setHours(9, 0, 0, 0);
    return time;
  });
  const [selectedDate, setSelectedDate] = useState('No Date');
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [showTimePicker, setShowTimePicker] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [loadingTask, setLoadingTask] = useState(Boolean(id));

  const [message, setMessage] = useState('');
  const [messageTitle, setMessageTitle] = useState('');
  const [messageType, setMessageType] = useState<'error' | 'success'>('error');

  const surface = isDark ? '#25213B' : '#FFFFFF';
  const border = colors.glassBorder;

  const showMessage = (
    title: string,
    description: string,
    type: 'error' | 'success' = 'error'
  ) => {
    setMessageTitle(title);
    setMessage(description);
    setMessageType(type);
  };

  const clearMessage = () => {
    setMessage('');
    setMessageTitle('');
  };

  useFocusEffect(
    useCallback(() => {
      if (!id) {
        setTitle('');
        setDescription('');
        setCategory('Personal');
        setPriority('Medium');
        setDueDate(null);
        setSelectedDate('No Date');
        setShowDatePicker(false);
        setShowTimePicker(false);
        setSaving(false);
        setSaved(false);
        clearMessage();

        const defaultTime = new Date();
        defaultTime.setHours(9, 0, 0, 0);
        setDueTime(defaultTime);
      }
    }, [id])
  );

 
  useEffect(() => {
    if (!id) {
      setLoadingTask(false);
      return;
    }

    let isActive = true;

    const loadTask = async () => {
      setSaved(false);
      setSaving(false);
      setLoadingTask(true);
      clearMessage();

      try {
        const tasks = await getTasks();
        const task = tasks.find((item) => item.id === id);

        if (!isActive) return;

        if (!task) {
          router.replace('/tasks');
          return;
        }

        setTitle(task.title);
        setDescription(task.description);
        setCategory(task.category);
        setPriority(task.priority);

        const date = task.dueDate?.toDate() ?? null;

        setDueDate(date);

        if (date) {
          setDueTime(new Date(date));
        } else {
          const defaultTime = new Date();
          defaultTime.setHours(9, 0, 0, 0);
          setDueTime(defaultTime);
        }

        setSelectedDate(date ? 'Custom Date' : 'No Date');
        setShowDatePicker(false);
        setShowTimePicker(false);
      } catch {
        if (isActive) {
          router.replace('/tasks');
        }
      } finally {
        if (isActive) {
          setLoadingTask(false);
        }
      }
    };

    void loadTask();

    return () => {
      isActive = false;
    };
  }, [id]);


  const handleDateSelection = (label: string, days: number) => {
    const date = new Date();
    date.setHours(0, 0, 0, 0);
    date.setDate(date.getDate() + days);

    setDueDate(date);
    setSelectedDate(label);
    clearMessage();
  };

  const handleCustomDate = (
    _event: DateTimePickerChangeEvent,
    date: Date
  ) => {
    if (Platform.OS === 'android') {
      setShowDatePicker(false);
    }

    const selected = new Date(date);
    selected.setHours(0, 0, 0, 0);

    setDueDate(selected);
    setSelectedDate('Custom Date');
    clearMessage();
  };

  const handleCustomTime = (
    _event: DateTimePickerChangeEvent,
    time: Date
  ) => {
    if (Platform.OS === 'android') {
      setShowTimePicker(false);
    }

    setDueTime(new Date(time));
    clearMessage();
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-US', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });
  };

  const formatTime = (time: Date) => {
    return time.toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
    });
  };

  const handleSave = async () => {
    if (saving || saved) return;

    clearMessage();

    const cleanTitle = title.trim();

    if (!cleanTitle) {
      showMessage(
        'Task Title Required',
        'Give your task a name before saving. What needs to be done?'
      );
      return;
    }

    if (cleanTitle.length < 2) {
      showMessage(
        'Title Too Short',
        'Please enter a task title containing at least 2 characters.'
      );
      return;
    }

    if (cleanTitle.length > 100) {
      showMessage(
        'Title Too Long',
        'Your task title cannot exceed 100 characters.'
      );
      return;
    }

    const finalDueDate = dueDate
      ? new Date(
          dueDate.getFullYear(),
          dueDate.getMonth(),
          dueDate.getDate(),
          dueTime.getHours(),
          dueTime.getMinutes(),
          0,
          0
        )
      : null;

    const taskData: TaskInput = {
      title: cleanTitle,
      description: description.trim(),
      category,
      priority,
      dueDate: finalDueDate,
    };

    try {
      setSaving(true);

      if (isEditing && id) {
        await updateTask(id, taskData);

        showMessage(
          'Task Updated Successfully!',
          'Your changes have been saved. Great job!',
          'success'
        );
      } else {
        await createTask(taskData);

        showMessage(
          'Task Created Successfully!',
          'Your new task has been added to your task list.',
          'success'
        );
      }

      setSaved(true);

      setTimeout(() => {
        router.replace('/tasks');
      }, 1200);
    } catch {
      showMessage(
        'Unable to Save Task',
        'Something went wrong while saving your task. Please check your connection and try again.'
      );
    } finally {
      setSaving(false);
    }
  };

  const cardStyle = {
    backgroundColor: surface,
    borderColor: border,
  };

  const renderSectionHeading = (
    icon: React.ComponentProps<typeof Ionicons>['name'],
    heading: string,
    subtitle: string
  ) => (
    <View style={styles.sectionHeading}>
      <View
        style={[
          styles.sectionIcon,
          { backgroundColor: colors.backgroundSelected },
        ]}
      >
        <Ionicons name={icon} size={19} color={colors.primary} />
      </View>

      <View style={styles.sectionHeadingText}>
        <Text style={[styles.sectionTitle, { color: colors.text }]}>
          {heading}
        </Text>
        <Text style={[styles.sectionSubtitle, { color: colors.textSecondary }]}>
          {subtitle}
        </Text>
      </View>
    </View>
  );

  if (loadingTask) {
    return (
      <View
        style={[
          styles.container,
          {
            backgroundColor: colors.background,
            justifyContent: 'center',
            alignItems: 'center',
          },
        ]}
      >
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  }

  return (
    <KeyboardAvoidingView
      style={[styles.container, { backgroundColor: colors.background }]}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={[
          styles.content,
          {
            paddingTop: insets.top + 18,
            paddingBottom: insets.bottom + 120,
          },
        ]}
      >
        <View style={styles.heading}>
          <View>
            <Text style={[styles.eyebrow, { color: colors.primary }]}>
              STAY PRODUCTIVE
            </Text>

            <Text style={[styles.headingTitle, { color: colors.text }]}>
              {isEditing ? 'Edit Task' : 'Create New Task'}
            </Text>

            <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
              {isEditing
                ? 'Update your task details and stay organized.'
                : 'Plan it. Organize it. Get it done.'}
            </Text>
          </View>

          <View
            style={[
              styles.headingIcon,
              { backgroundColor: colors.backgroundSelected },
            ]}
          >
            <Ionicons
              name="create-outline"
              size={27}
              color={colors.primary}
            />
          </View>
        </View>

        <View style={[styles.formCard, cardStyle]}>
          {renderSectionHeading(
            'document-text-outline',
            'Task Details',
            'Give your task a clear name and description'
          )}

          <Text style={[styles.label, { color: colors.text }]}>
            Task Title *
          </Text>

          <TextInput
            value={title}
            onChangeText={(value) => {
              setTitle(value);
              clearMessage();
            }}
            placeholder="What needs to be done?"
            placeholderTextColor={colors.textSecondary}
            style={[
              styles.input,
              {
                backgroundColor: colors.background,
                borderColor: border,
                color: colors.text,
              },
            ]}
            maxLength={100}
            editable={!saving && !saved}
            returnKeyType="next"
          />

          <Text style={[styles.label, { color: colors.text }]}>
            Description
          </Text>

          <TextInput
            value={description}
            onChangeText={(value) => {
              setDescription(value);
              clearMessage();
            }}
            placeholder="Add some details about your task..."
            placeholderTextColor={colors.textSecondary}
            multiline
            textAlignVertical="top"
            style={[
              styles.input,
              styles.descriptionInput,
              {
                backgroundColor: colors.background,
                borderColor: border,
                color: colors.text,
              },
            ]}
            maxLength={500}
            editable={!saving && !saved}
          />
        </View>

        <View style={[styles.formCard, cardStyle]}>
          {renderSectionHeading(
            'grid-outline',
            'Category',
            'Choose a category for your task'
          )}

          <View style={styles.optionsContainer}>
            {categories.map((item) => {
              const selected = category === item;

              return (
                <Pressable
                  key={item}
                  disabled={saving || saved}
                  onPress={() => {
                    setCategory(item);
                    clearMessage();
                  }}
                  style={[
                    styles.categoryOption,
                    {
                      backgroundColor: selected
                        ? colors.backgroundSelected
                        : colors.background,
                      borderColor: selected ? colors.primary : border,
                    },
                  ]}
                >
                  <Text
                    style={[
                      styles.optionText,
                      {
                        color: selected ? colors.primary : colors.textSecondary,
                      },
                    ]}
                  >
                    {item}
                  </Text>

                  {selected && (
                    <Ionicons
                      name="checkmark-circle"
                      size={15}
                      color={colors.primary}
                    />
                  )}
                </Pressable>
              );
            })}
          </View>
        </View>

        <View style={[styles.formCard, cardStyle]}>
          {renderSectionHeading(
            'flag-outline',
            'Priority',
            'How important is this task?'
          )}

          <View style={styles.priorityContainer}>
            {priorities.map((item) => {
              const selected = priority === item.label;

              return (
                <Pressable
                  key={item.label}
                  disabled={saving || saved}
                  onPress={() => {
                    setPriority(item.label);
                    clearMessage();
                  }}
                  style={[
                    styles.priorityOption,
                    {
                      backgroundColor: selected
                        ? colors.backgroundSelected
                        : colors.background,
                      borderColor: selected ? colors.primary : border,
                    },
                  ]}
                >
                  <Ionicons
                    name={item.icon}
                    size={18}
                    color={selected ? colors.primary : colors.textSecondary}
                  />

                  <Text
                    style={[
                      styles.optionText,
                      {
                        color: selected ? colors.primary : colors.textSecondary,
                      },
                    ]}
                  >
                    {item.label}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        </View>

        <View style={[styles.formCard, cardStyle]}>
          {renderSectionHeading(
            'calendar-outline',
            'Due Date & Time',
            'When should this task be completed?'
          )}

          <View style={styles.dateContainer}>
            {dueDateOptions.map((item) => {
              const selected = selectedDate === item.label;

              return (
                <Pressable
                  key={item.label}
                  disabled={saving || saved}
                  onPress={() => handleDateSelection(item.label, item.days)}
                  style={[
                    styles.dateOption,
                    {
                      backgroundColor: selected
                        ? colors.backgroundSelected
                        : colors.background,
                      borderColor: selected ? colors.primary : border,
                    },
                  ]}
                >
                  <Text
                    style={[
                      styles.optionText,
                      {
                        color: selected ? colors.primary : colors.textSecondary,
                      },
                    ]}
                  >
                    {item.label}
                  </Text>
                </Pressable>
              );
            })}
          </View>

          <Pressable
            disabled={saving || saved}
            onPress={() => setShowDatePicker(true)}
            style={[
              styles.customDateButton,
              {
                backgroundColor:
                  selectedDate === 'Custom Date'
                    ? colors.backgroundSelected
                    : colors.background,
                borderColor:
                  selectedDate === 'Custom Date' ? colors.primary : border,
              },
            ]}
          >
            <Ionicons name="calendar" size={19} color={colors.primary} />

            <View style={styles.customDateText}>
              <Text style={[styles.customDateTitle, { color: colors.text }]}>
                Custom Date
              </Text>
              <Text
                style={[
                  styles.customDateSubtitle,
                  { color: colors.textSecondary },
                ]}
              >
                {selectedDate === 'Custom Date' && dueDate
                  ? formatDate(dueDate)
                  : 'Choose a specific date'}
              </Text>
            </View>

            <Ionicons
              name="chevron-forward"
              size={18}
              color={colors.textSecondary}
            />
          </Pressable>

          {dueDate && (
            <>
              <Pressable
                disabled={saving || saved}
                onPress={() => setShowTimePicker(true)}
                style={[
                  styles.customDateButton,
                  {
                    backgroundColor: colors.background,
                    borderColor: border,
                  },
                ]}
              >
                <Ionicons
                  name="time-outline"
                  size={20}
                  color={colors.primary}
                />

                <View style={styles.customDateText}>
                  <Text
                    style={[styles.customDateTitle, { color: colors.text }]}
                  >
                    Due Time
                  </Text>
                  <Text
                    style={[
                      styles.customDateSubtitle,
                      { color: colors.textSecondary },
                    ]}
                  >
                    {formatTime(dueTime)}
                  </Text>
                </View>

                <Ionicons
                  name="chevron-forward"
                  size={18}
                  color={colors.textSecondary}
                />
              </Pressable>

              {showTimePicker && (
                <DateTimePicker
                  value={dueTime}
                  mode="time"
                  display={Platform.OS === 'ios' ? 'spinner' : 'default'}
                  onValueChange={handleCustomTime}
                  onDismiss={() => setShowTimePicker(false)}
                />
              )}

              {Platform.OS === 'ios' && showTimePicker && (
                <Pressable
                  onPress={() => setShowTimePicker(false)}
                  style={[
                    styles.dateDoneButton,
                    { backgroundColor: colors.primary },
                  ]}
                >
                  <Text style={styles.dateDoneText}>Done</Text>
                </Pressable>
              )}
            </>
          )}

          <Pressable
            disabled={saving || saved}
            onPress={() => {
              setDueDate(null);
              setSelectedDate('No Date');
              setShowDatePicker(false);
              setShowTimePicker(false);
              clearMessage();
            }}
            style={[
              styles.noDateButton,
              {
                backgroundColor:
                  selectedDate === 'No Date'
                    ? colors.backgroundSelected
                    : colors.background,
                borderColor:
                  selectedDate === 'No Date' ? colors.primary : border,
              },
            ]}
          >
            <Ionicons
              name="close-circle-outline"
              size={17}
              color={
                selectedDate === 'No Date'
                  ? colors.primary
                  : colors.textSecondary
              }
            />

            <Text
              style={[
                styles.optionText,
                {
                  color:
                    selectedDate === 'No Date'
                      ? colors.primary
                      : colors.textSecondary,
                },
              ]}
            >
              No Due Date
            </Text>
          </Pressable>

          {showDatePicker && (
            <DateTimePicker
              value={dueDate ?? new Date()}
              mode="date"
              display={Platform.OS === 'ios' ? 'spinner' : 'default'}
              minimumDate={new Date()}
              onValueChange={handleCustomDate}
              onDismiss={() => setShowDatePicker(false)}
            />
          )}

          {Platform.OS === 'ios' && showDatePicker && (
            <Pressable
              onPress={() => setShowDatePicker(false)}
              style={[
                styles.dateDoneButton,
                { backgroundColor: colors.primary },
              ]}
            >
              <Text style={styles.dateDoneText}>Done</Text>
            </Pressable>
          )}
        </View>

        {message !== '' && (
          <View
            style={[
              styles.messageContainer,
              {
                backgroundColor:
                  messageType === 'success'
                    ? isDark ? '#173C32' : '#E9F9F1'
                    : isDark ? '#40232F' : '#FFF0F1',
                borderColor:
                  messageType === 'success'
                    ? '#37B87955'
                    : '#E74C3C35',
              },
            ]}
          >
            <View
              style={[
                styles.messageIconContainer,
                {
                  backgroundColor:
                    messageType === 'success'
                      ? '#37B87920'
                      : '#E74C3C20',
                },
              ]}
            >
              <Ionicons
                name={
                  messageType === 'success'
                    ? 'checkmark-circle'
                    : 'alert-circle'
                }
                size={23}
                color={messageType === 'success' ? '#27AE70' : '#E74C3C'}
              />
            </View>

            <View style={styles.messageContent}>
              <Text
                style={[
                  styles.messageTitle,
                  {
                    color: messageType === 'success'
                      ? '#27AE70'
                      : '#E74C3C',
                  },
                ]}
              >
                {messageTitle}
              </Text>

              <Text
                style={[
                  styles.messageText,
                  { color: colors.textSecondary },
                ]}
              >
                {message}
              </Text>
            </View>
          </View>
        )}

        <Pressable
          onPress={handleSave}
          disabled={saving || saved}
          style={[
            styles.saveButton,
            {
              backgroundColor: colors.primary,
              shadowColor: colors.primary,
              opacity: saving || saved ? 0.7 : 1,
            },
          ]}
        >
          {saving ? (
            <ActivityIndicator color="#FFFFFF" />
          ) : (
            <>
              <Ionicons
                name="checkmark-circle-outline"
                size={21}
                color="#FFFFFF"
              />
              <Text style={styles.saveButtonText}>
                {saved
                  ? 'Saved Successfully'
                  : isEditing
                    ? 'Save Changes'
                    : 'Create Task'}
              </Text>
            </>
          )}
        </Pressable>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    paddingHorizontal: 20,
  },
  heading: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 23,
  },
  eyebrow: {
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 2,
    marginBottom: 7,
  },
  headingTitle: {
    fontSize: 26,
    fontWeight: '800',
    letterSpacing: -0.7,
  },
  subtitle: {
    fontSize: 13,
    marginTop: 6,
  },
  headingIcon: {
    width: 52,
    height: 52,
    borderRadius: 17,
    justifyContent: 'center',
    alignItems: 'center',
  },
  formCard: {
    borderWidth: 1,
    borderRadius: 23,
    padding: 18,
    marginBottom: 15,
    elevation: 5,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.07,
    shadowRadius: 12,
  },
  sectionHeading: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 19,
  },
  sectionIcon: {
    width: 39,
    height: 39,
    borderRadius: 13,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 11,
  },
  sectionHeadingText: {
    flex: 1,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '800',
  },
  sectionSubtitle: {
    fontSize: 11,
    marginTop: 3,
  },
  label: {
    fontSize: 13,
    fontWeight: '700',
    marginBottom: 9,
  },
  input: {
    minHeight: 50,
    borderRadius: 13,
    borderWidth: 1,
    paddingHorizontal: 14,
    fontSize: 14,
    marginBottom: 18,
  },
  descriptionInput: {
    height: 105,
    paddingTop: 13,
    marginBottom: 0,
  },
  optionsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 9,
  },
  categoryOption: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 13,
    paddingVertical: 11,
    borderRadius: 12,
    borderWidth: 1,
  },
  optionText: {
    fontSize: 12,
    fontWeight: '700',
  },
  priorityContainer: {
    flexDirection: 'row',
    gap: 9,
  },
  priorityOption: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 6,
    paddingVertical: 13,
    borderRadius: 12,
    borderWidth: 1,
  },
  dateContainer: {
    flexDirection: 'row',
    gap: 8,
  },
  dateOption: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 12,
    borderRadius: 11,
    borderWidth: 1,
  },
  customDateButton: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 13,
    borderRadius: 13,
    borderWidth: 1,
    marginTop: 12,
  },
  customDateText: {
    flex: 1,
    marginLeft: 11,
  },
  customDateTitle: {
    fontSize: 13,
    fontWeight: '800',
  },
  customDateSubtitle: {
    fontSize: 11,
    marginTop: 3,
  },
  noDateButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 12,
    borderRadius: 11,
    borderWidth: 1,
    marginTop: 10,
  },
  dateDoneButton: {
    alignItems: 'center',
    paddingVertical: 11,
    borderRadius: 11,
    marginTop: 10,
  },
  dateDoneText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '800',
  },
  messageContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
    borderRadius: 16,
    marginBottom: 18,
    borderWidth: 1,
    overflow: 'hidden',
  },
  messageIconContainer: {
    width: 39,
    height: 39,
    borderRadius: 13,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  messageContent: {
    flex: 1,
  },
  messageTitle: {
    fontSize: 13,
    fontWeight: '900',
    marginBottom: 4,
  },
  messageText: {
    fontSize: 12,
    lineHeight: 18,
  },
  saveButton: {
    height: 56,
    borderRadius: 16,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 10,
    marginTop: 3,
    marginBottom: 15,
    elevation: 7,
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
  },
  saveButtonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '800',
  },
});