// =====================================
// SILKMART DELIVERY MANAGEMENT
// =====================================

import React, { useEffect, useMemo, useState } from "react";

import {
  ActivityIndicator,
  Image,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";

import { Ionicons } from "@expo/vector-icons";

// Firebase database operations
import {
  collection,
  doc,
  getDoc,
  onSnapshot,
  runTransaction,
  serverTimestamp,
} from "firebase/firestore";

import { auth, db } from "../../firebase/config";

// Shared administrative interface components
import {
  C,
  Heading,
  S,
  Search,
  Stat,
} from "../../components/AdminUI";

import DeliveryDateModal from "../../components/DeliveryDateModal";

// Delivery completion and inventory integration
import { completeSilkwormDelivery } from "../../lib/silkwormDelivery";

import type {
  DemoOrder,
  DeliveryStatus,
} from "../../lib/customerOrders";

// =====================================
// DELIVERY TYPES
// =====================================

type DeliveryFilter =
  | "All"
  | "Pending"
  | "Scheduled"
  | "Preparing"
  | "Out for Delivery"
  | "Delivered";

type StageAction = {
  next: DeliveryStatus;
  label: string;
  icon: React.ComponentProps<typeof Ionicons>["name"];
};

// =====================================
// DELIVERY CONSTANTS
// =====================================

const FILTERS: DeliveryFilter[] = [
  "All",
  "Pending",
  "Scheduled",
  "Preparing",
  "Out for Delivery",
  "Delivered",
];

const STAGES: DeliveryStatus[] = [
  "Pending",
  "Scheduled",
  "Preparing",
  "Out for Delivery",
  "Delivered",
];

// Shared interface colors
const MUTED = "#627C6E";
const SURFACE = "#FFFDF8";

// =====================================
// DATE FORMATTING AND VALIDATION
// =====================================

// Format delivery dates for display.
function formatDate(value?: string): string {
  if (!value) return "Not set";

  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return value;
  }

  const [year, month, day] = value.split("-").map(Number);
  const date = new Date(year, month - 1, day);

  if (
    date.getFullYear() !== year ||
    date.getMonth() !== month - 1 ||
    date.getDate() !== day
  ) {
    return value;
  }

  return date.toLocaleDateString("en-PH", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

// Return today's date using the device's local time.
function localToday(): string {
  const date = new Date();

  return [
    date.getFullYear(),
    String(date.getMonth() + 1).padStart(2, "0"),
    String(date.getDate()).padStart(2, "0"),
  ].join("-");
}

// Validate the selected delivery date.
function validDeliveryDate(value: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return false;
  }

  const [year, month, day] = value.split("-").map(Number);
  const date = new Date(year, month - 1, day);

  return (
    date.getFullYear() === year &&
    date.getMonth() === month - 1 &&
    date.getDate() === day
  );
}

// =====================================
// DELIVERY STAGE TRANSITIONS
// =====================================

function nextStage(status: DeliveryStatus): StageAction | null {
  switch (status) {
    case "Scheduled":
      return {
        next: "Preparing",
        label: "Start Preparing",
        icon: "cube-outline",
      };

    case "Preparing":
      return {
        next: "Out for Delivery",
        label: "Out for Delivery",
        icon: "car-outline",
      };

    case "Out for Delivery":
      return {
        next: "Delivered",
        label: "Mark Delivered",
        icon: "checkmark-circle-outline",
      };

    default:
      return null;
  }
}

// =====================================
// FIRESTORE ORDER NORMALIZATION
// =====================================

// Convert Firestore records into the application's order format.
function normalizeOrder(
  id: string,
  data: Record<string, any>
): DemoOrder {
  const status =
    data.status === "Confirmed" ||
    data.status === "Rejected"
      ? data.status
      : "Pending";

  const deliveryStatus: DeliveryStatus =
    STAGES.includes(data.deliveryStatus)
      ? data.deliveryStatus
      : "Pending";

  return {
    id,
    customerUid: String(data.customerUid ?? ""),
    createdAt:
      typeof data.createdAt?.toDate === "function"
        ? data.createdAt.toDate().toISOString()
        : String(data.createdAt ?? ""),
    status,
    deliveryStatus,
    preferredDeliveryDate: String(
      data.preferredDeliveryDate ?? ""
    ),
    confirmedDeliveryDate: String(
      data.confirmedDeliveryDate ?? ""
    ),
    items: Array.isArray(data.items) ? data.items : [],
  };
}

// =====================================
// PRODUCT PHOTO COMPONENT
// =====================================

// Display a product image or a fallback icon.
function ProductPhoto({
  imageUrl,
  name,
}: {
  imageUrl?: string;
  name: string;
}) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [imageUrl]);

  return (
    <View style={styles.imageContainer}>
      {imageUrl && !failed ? (
        <Image
          source={{ uri: imageUrl }}
          style={styles.productImage}
          resizeMode="cover"
          accessibilityLabel={`${name} product image`}
          onError={() => setFailed(true)}
        />
      ) : (
        <Ionicons
          name="bag-handle-outline"
          size={24}
          color={C.green}
        />
      )}
    </View>
  );
}

// =====================================
// MAIN DELIVERY MANAGEMENT SCREEN
// =====================================

export default function Delivery() {
  // =====================================
  // ORDER AND PRODUCT STATE
  // =====================================

  const [orders, setOrders] = useState<DemoOrder[]>([]);

  const [productImages, setProductImages] = useState<
    Record<string, string>
  >({});

  // =====================================
  // SEARCH AND SELECTION STATE
  // =====================================

  const [queryText, setQueryText] = useState("");
  const [filter, setFilter] = useState<DeliveryFilter>("All");
  const [selectedOrderId, setSelectedOrderId] =
    useState<string | null>(null);

  // =====================================
  // CALENDAR AND SAVING STATE
  // =====================================

  const [calendarOpen, setCalendarOpen] = useState(false);
  const [saving, setSaving] = useState(false);

  // =====================================
  // CONFIRMATION DIALOG STATE
  // =====================================

  const [stageConfirmation, setStageConfirmation] =
    useState<{
      orderId: string;
      next: DeliveryStatus;
    } | null>(null);

  const [deleteConfirmationId, setDeleteConfirmationId] =
    useState<string | null>(null);

  // =====================================
  // LOADING AND ERROR STATE
  // =====================================

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  // =====================================
  // REAL-TIME ORDER SUBSCRIPTION
  // =====================================

  // Listen for order changes in Firestore.
  useEffect(() => {
    const unsubscribe = onSnapshot(
      collection(db, "orders"),
      snapshot => {
        const records = snapshot.docs
          .map(entry =>
            normalizeOrder(entry.id, entry.data())
          )
          .sort((a, b) =>
            b.createdAt.localeCompare(a.createdAt)
          );

        setOrders(records);
        setLoading(false);
        setError("");
      },
      reason => {
        setLoading(false);
        setError(reason.message);
      }
    );

    return unsubscribe;
  }, []);

  // =====================================
  // SELECTED ORDER
  // =====================================

  const selectedOrder = useMemo(
    () =>
      orders.find(order => order.id === selectedOrderId) ??
      null,
    [orders, selectedOrderId]
  );

  // =====================================
  // UNIQUE PRODUCT IDENTIFIERS
  // =====================================

  const productIdsKey = useMemo(() => {
    const ids = orders.flatMap(order =>
      (order.items ?? [])
        .map(item => item.productId)
        .filter(Boolean)
    );

    return Array.from(new Set(ids))
      .sort()
      .join("|");
  }, [orders]);

  // =====================================
  // LOAD PRODUCT IMAGES
  // =====================================

  useEffect(() => {
    let active = true;

    async function loadProductImages() {
      const images: Record<string, string> = {};

      const ids = productIdsKey
        ? productIdsKey.split("|")
        : [];

      await Promise.all(
        ids.map(async productId => {
          try {
            const snapshot = await getDoc(
              doc(db, "products", productId)
            );

            if (!snapshot.exists()) return;

            const imageUrl = snapshot.data().imageUrl;

            if (
              typeof imageUrl === "string" &&
              imageUrl.length > 0
            ) {
              images[productId] = imageUrl;
            }
          } catch {
            // Use the saved image or fallback icon.
          }
        })
      );

      if (active) {
        setProductImages(images);
      }
    }

    void loadProductImages();

    return () => {
      active = false;
    };
  }, [productIdsKey]);

  // =====================================
  // DELIVERY SEARCH AND FILTERING
  // =====================================

  const displayed = useMemo(() => {
    const search = queryText.trim().toLowerCase();

    return orders.filter(order => {
      const matchesFilter =
        filter === "All" ||
        order.deliveryStatus === filter;

      const searchable = [
        order.id,
        order.customerUid,
        ...(order.items ?? []).map(item => item.name),
        ...(order.items ?? []).map(item => item.color),
      ]
        .join(" ")
        .toLowerCase();

      return (
        matchesFilter &&
        searchable.includes(search)
      );
    });
  }, [orders, filter, queryText]);

  // =====================================
  // SAVE DELIVERY UPDATES
  // =====================================

  async function saveDelivery(
    orderId: string,
    nextStatus: DeliveryStatus,
    requestedDate?: string
  ) {
    if (saving) return;

    setSaving(true);
    setError("");

    try {
      // =====================================
      // DELIVERY COMPLETION AND STOCK DEDUCTION
      // =====================================
      //
      // The helper updates the order, purchased
      // product quantities, color stock, and
      // linked silkworm inventory atomically.
      //
      // Never use the status-only transaction
      // when completing a delivery.

      if (nextStatus === "Delivered") {
        await completeSilkwormDelivery(orderId);

        setCalendarOpen(false);
        setSelectedOrderId(null);

        return;
      }

      // =====================================
      // EXISTING DELIVERY TRANSITIONS
      // =====================================

      const orderRef = doc(db, "orders", orderId);

      await runTransaction(db, async transaction => {
        const snapshot = await transaction.get(orderRef);

        if (!snapshot.exists()) {
          throw new Error(
            "This order no longer exists."
          );
        }

        const data = snapshot.data();

        // Only confirmed orders can proceed to delivery.
        if (data.status !== "Confirmed") {
          throw new Error(
            "Only confirmed orders can be scheduled for delivery."
          );
        }

        const currentStatus: DeliveryStatus =
          STAGES.includes(data.deliveryStatus)
            ? data.deliveryStatus
            : "Pending";

        // Completed deliveries cannot be modified.
        if (currentStatus === "Delivered") {
          throw new Error(
            "This order is already delivered and cannot be changed."
          );
        }

        // =====================================
        // SCHEDULING AND RESCHEDULING
        // =====================================

        if (nextStatus === "Scheduled") {
          if (
            currentStatus !== "Pending" &&
            currentStatus !== "Scheduled" &&
            currentStatus !== "Preparing"
          ) {
            throw new Error(
              "This delivery can no longer be rescheduled."
            );
          }

          const date = requestedDate?.trim() ?? "";

          if (
            !validDeliveryDate(date) ||
            date < localToday()
          ) {
            throw new Error(
              "Please select a valid delivery date that is today or later."
            );
          }

          const resultingStatus =
            currentStatus === "Preparing"
              ? "Preparing"
              : "Scheduled";

          transaction.update(orderRef, {
            deliveryStatus: resultingStatus,
            confirmedDeliveryDate: date,
            scheduledAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          });

          return;
        }

        // =====================================
        // VALIDATE NEXT DELIVERY STAGE
        // =====================================

        const expected = nextStage(currentStatus);

        if (
          !expected ||
          expected.next !== nextStatus
        ) {
          throw new Error(
            "Please complete the current delivery stage before proceeding."
          );
        }

        const confirmedDate = String(
          data.confirmedDeliveryDate ?? ""
        );

        if (!confirmedDate) {
          throw new Error(
            "Confirm a delivery date before updating its delivery stage."
          );
        }

        // =====================================
        // SAVE DELIVERY STATUS AND TIMESTAMP
        // =====================================

        const stageTimestampField =
          nextStatus === "Preparing"
            ? "preparingAt"
            : "dispatchedAt";

        transaction.update(orderRef, {
          deliveryStatus: nextStatus,
          confirmedDeliveryDate: confirmedDate,
          [stageTimestampField]: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      });

      setCalendarOpen(false);
      setSelectedOrderId(null);
    } catch (reason) {
      setError(
        reason instanceof Error
          ? reason.message
          : "Unable to update delivery."
      );
    } finally {
      setSaving(false);
    }
  }

  // =====================================
  // PERMANENTLY DELETE ELIGIBLE ORDERS
  // =====================================

  async function deleteEligibleOrder(orderId: string) {
    if (saving || !auth.currentUser) return;

    setSaving(true);
    setError("");

    try {
      const orderRef = doc(db, "orders", orderId);

      await runTransaction(db, async transaction => {
        const snapshot = await transaction.get(orderRef);

        if (!snapshot.exists()) {
          throw new Error(
            "This order has already been removed."
          );
        }

        const data = snapshot.data();

        // Verify that the order is eligible for deletion.
        const isDelivered =
          data.status === "Confirmed" &&
          data.deliveryStatus === "Delivered";

        const isRejected =
          data.status === "Rejected" &&
          data.deliveryStatus === "Pending";

        if (!isDelivered && !isRejected) {
          throw new Error(
            "Only rejected orders or fully delivered confirmed orders can be deleted."
          );
        }

        transaction.delete(orderRef);
      });

      setDeleteConfirmationId(null);
    } catch (reason) {
      setError(
        reason instanceof Error
          ? reason.message
          : "Unable to delete this order."
      );
    } finally {
      setSaving(false);
    }
  }

  // =====================================
  // DELIVERY CALENDAR CONTROLS
  // =====================================

  function openCalendar(order: DemoOrder) {
    if (saving) return;

    if (
      order.status !== "Confirmed" ||
      order.deliveryStatus === "Delivered" ||
      order.deliveryStatus === "Out for Delivery"
    ) {
      return;
    }

    setSelectedOrderId(order.id);
    setCalendarOpen(true);
  }

  function closeCalendar() {
    if (saving) return;

    setCalendarOpen(false);
    setSelectedOrderId(null);
  }

  // =====================================
  // DELIVERY DASHBOARD STATISTICS
  // =====================================

  const readyCount = orders.filter(
    order =>
      order.status === "Confirmed" &&
      order.deliveryStatus === "Pending"
  ).length;

  const scheduledCount = orders.filter(
    order => order.deliveryStatus === "Scheduled"
  ).length;

  const dispatchedCount = orders.filter(
    order => order.deliveryStatus === "Out for Delivery"
  ).length;

  const deliveredCount = orders.filter(
    order => order.deliveryStatus === "Delivered"
  ).length;
    // =====================================
  // MAIN DELIVERY SCREEN INTERFACE
  // =====================================

  return (
    <ScrollView
      style={S.page}
      contentContainerStyle={S.content}
      keyboardShouldPersistTaps="handled"
    >
      <Heading
        label="DELIVERY MANAGEMENT"
        title="Delivery Management"
        description="Manage preferred dates, delivery schedules, and order fulfillment."
      />

      {/* DELIVERY STATISTICS */}

      <View style={styles.statsContainer}>
        <Stat
          icon="calendar-outline"
          label="Ready to Schedule"
          value={String(readyCount)}
        />

        <Stat
          icon="calendar-number-outline"
          label="Scheduled"
          value={String(scheduledCount)}
        />

        <Stat
          icon="car-outline"
          label="Out for Delivery"
          value={String(dispatchedCount)}
        />

        <Stat
          icon="checkmark-circle-outline"
          label="Delivered"
          value={String(deliveredCount)}
        />
      </View>

      {/* DELIVERY REQUESTS AND SEARCH */}

      <View style={S.card}>
        <Search
          value={queryText}
          onChange={setQueryText}
          placeholder="Search order ID, customer or product..."
        />

        {/* DELIVERY STATUS FILTERS */}

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.filters}
        >
          {FILTERS.map(option => {
            const active = filter === option;

            return (
              <Pressable
                key={option}
                style={[
                  S.chip,
                  active && S.chipActive,
                ]}
                onPress={() => setFilter(option)}
              >
                <Text
                  style={{
                    fontSize: 11,
                    color: active
                      ? "#FFFFFF"
                      : C.dark,
                  }}
                >
                  {option}
                </Text>
              </Pressable>
            );
          })}
        </ScrollView>

        {/* LOADING, ERROR AND EMPTY STATES */}

        {loading && (
          <ActivityIndicator color={C.green} />
        )}

        {!!error && (
          <Text style={styles.errorText}>
            {error}
          </Text>
        )}

        {!loading && displayed.length === 0 && (
          <Text style={S.muted}>
            No matching delivery requests.
          </Text>
        )}

        {/* INDIVIDUAL DELIVERY ORDERS */}

        {displayed.map(order => {
          const stage = nextStage(order.deliveryStatus);
          const isConfirmed = order.status === "Confirmed";

          const canSchedule =
            isConfirmed &&
            [
              "Pending",
              "Scheduled",
              "Preparing",
            ].includes(order.deliveryStatus);

          return (
            <View
              key={order.id}
              style={styles.orderContainer}
            >
              <Text style={S.strong}>
                {order.id}
              </Text>

              <Text style={styles.customerText}>
                Customer UID: {order.customerUid}
              </Text>

              {/* ORDERED PRODUCT LIST */}

              <View style={styles.productList}>
                {(order.items ?? []).map(
                  (item, index) => {
                    const imageUrl =
                      productImages[item.productId] ||
                      item.imageUrl ||
                      "";

                    return (
                      <View
                        key={`${item.productId}:${item.color}:${index}`}
                        style={styles.productRow}
                      >
                        <ProductPhoto
                          imageUrl={imageUrl}
                          name={item.name}
                        />

                        <View style={styles.productDetails}>
                          <Text style={styles.productName}>
                            {item.name}
                          </Text>

                          <Text style={styles.productMeta}>
                            {item.quantity}
                          </Text>

                          {!!item.color && (
                            <Text style={styles.productMeta}>
                              Color: {item.color}
                            </Text>
                          )}
                        </View>
                      </View>
                    );
                  }
                )}
              </View>

              {/* ORDER AND DELIVERY SUMMARY */}

              <View style={styles.summary}>
                <Text style={styles.summaryText}>
                  Preferred date:{" "}
                  {formatDate(
                    order.preferredDeliveryDate
                  )}
                </Text>

                <Text style={styles.summaryText}>
                  Order status: {order.status}
                </Text>

                <Text style={styles.summaryText}>
                  Delivery status: {order.deliveryStatus}
                </Text>

                <Text style={styles.summaryText}>
                  Confirmed date:{" "}
                  {formatDate(
                    order.confirmedDeliveryDate
                  )}
                </Text>
              </View>

              {/* DELIVERY MANAGEMENT ACTIONS */}

              {isConfirmed ? (
                <View style={styles.actions}>

                  {/* SCHEDULE OR RESCHEDULE DELIVERY */}

                  {canSchedule && (
                    <Pressable
                      disabled={saving}
                      style={[
                        S.chip,
                        S.chipActive,
                        saving && styles.disabledButton,
                      ]}
                      onPress={() => openCalendar(order)}
                    >
                      <Text style={styles.primaryText}>
                        {order.deliveryStatus === "Pending"
                          ? "Confirm Schedule"
                          : "Reschedule"}
                      </Text>
                    </Pressable>
                  )}

                  {/* ADVANCE TO THE NEXT DELIVERY STAGE */}

                  {stage &&
                    !!order.confirmedDeliveryDate && (
                      <Pressable
                        disabled={saving}
                        style={[
                          styles.nextStageButton,
                          saving && styles.disabledButton,
                        ]}
                        onPress={() => {
                          setStageConfirmation({
                            orderId: order.id,
                            next: stage.next,
                          });
                        }}
                      >
                        <Ionicons
                          name={stage.icon}
                          color={C.green}
                          size={16}
                        />

                        <Text style={styles.nextStageText}>
                          {stage.label}
                        </Text>
                      </Pressable>
                    )}

                  {/* COMPLETED DELIVERY INDICATOR */}

                  {order.deliveryStatus === "Delivered" && (
                    <View style={styles.completedBox}>
                      <Ionicons
                        name="checkmark-circle"
                        size={19}
                        color={C.green}
                      />

                      <Text style={styles.completedText}>
                        Delivery completed.
                      </Text>
                    </View>
                  )}

                  {/* DELETE COMPLETED DELIVERY */}

                  {order.deliveryStatus === "Delivered" && (
                    <Pressable
                      accessibilityRole="button"
                      accessibilityLabel={`Delete delivered order ${order.id}`}
                      disabled={saving}
                      style={[
                        styles.deleteDeliveredButton,
                        saving && styles.disabledButton,
                      ]}
                      onPress={() =>
                        setDeleteConfirmationId(order.id)
                      }
                    >
                      <Ionicons
                        name="trash-outline"
                        size={17}
                        color="#A43F3F"
                      />

                      <Text style={styles.deleteDeliveredText}>
                        Delete Delivered Order
                      </Text>
                    </Pressable>
                  )}
                </View>
              ) : (
                <View>

                  {/* PENDING OR REJECTED ORDER NOTICE */}

                  <View style={styles.noticeBox}>
                    <Ionicons
                      name={
                        order.status === "Rejected"
                          ? "close-circle-outline"
                          : "time-outline"
                      }
                      size={17}
                      color={C.green}
                    />

                    <Text style={styles.noticeText}>
                      {order.status === "Rejected"
                        ? "This order was rejected. Delivery scheduling is unavailable."
                        : "Confirm this order in Customer Orders before scheduling delivery."}
                    </Text>
                  </View>

                  {/* DELETE REJECTED ORDER */}

                  {order.status === "Rejected" &&
                    order.deliveryStatus === "Pending" && (
                      <Pressable
                        accessibilityRole="button"
                        accessibilityLabel={`Delete rejected order ${order.id}`}
                        disabled={saving}
                        style={[
                          styles.deleteDeliveredButton,
                          styles.rejectedDeleteButton,
                          saving && styles.disabledButton,
                        ]}
                        onPress={() =>
                          setDeleteConfirmationId(order.id)
                        }
                      >
                        <Ionicons
                          name="trash-outline"
                          size={17}
                          color="#A43F3F"
                        />

                        <Text style={styles.deleteDeliveredText}>
                          Delete Rejected Order
                        </Text>
                      </Pressable>
                    )}
                </View>
              )}
            </View>
          );
        })}
      </View>

      {/* =====================================
          DELIVERY DATE SELECTION MODAL
          ===================================== */}

      <DeliveryDateModal
        visible={calendarOpen}
        saving={saving}
        onClose={closeCalendar}
        onConfirm={date => {
          if (selectedOrder) {
            void saveDelivery(
              selectedOrder.id,
              "Scheduled",
              date
            );
          }
        }}
      />

      {/* =====================================
          DELIVERY STAGE CONFIRMATION MODAL
          ===================================== */}

      <Modal
        visible={stageConfirmation !== null}
        transparent
        animationType="fade"
        onRequestClose={() => {
          if (!saving) setStageConfirmation(null);
        }}
      >
        <View style={styles.confirmBackdrop}>
          <View style={styles.confirmCard}>
            <View style={styles.confirmIcon}>
              <Ionicons
                name="car-outline"
                color={C.green}
                size={25}
              />
            </View>

            <Text style={styles.confirmTitle}>
              {stageConfirmation?.next === "Delivered"
                ? "Complete Delivery"
                : "Update Delivery"}
            </Text>

            <Text style={styles.confirmDescription}>
              {stageConfirmation?.next === "Delivered"
                ? "Mark this order as Delivered and deduct all purchased products from stock, including linked silkworm inventory?"
                : stageConfirmation
                  ? `Change delivery status to "${stageConfirmation.next}"?`
                  : ""}
            </Text>

            {/* DELIVERY CONFIRMATION ACTIONS */}

            <View style={styles.confirmActions}>
              <Pressable
                disabled={saving}
                onPress={() =>
                  setStageConfirmation(null)
                }
                style={styles.confirmCancel}
              >
                <Text style={styles.confirmCancelText}>
                  Cancel
                </Text>
              </Pressable>

              <Pressable
                disabled={saving}
                onPress={() => {
                  const choice = stageConfirmation;
                  if (!choice || saving) return;

                  setStageConfirmation(null);

                  void saveDelivery(
                    choice.orderId,
                    choice.next
                  );
                }}
                style={[
                  styles.confirmAccept,
                  saving && styles.disabledButton,
                ]}
              >
                {saving ? (
                  <ActivityIndicator
                    color="#FFFFFF"
                    size="small"
                  />
                ) : (
                  <Text style={styles.confirmAcceptText}>
                    Confirm
                  </Text>
                )}
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>

      {/* =====================================
          ORDER DELETION CONFIRMATION MODAL
          ===================================== */}

      <Modal
        visible={deleteConfirmationId !== null}
        transparent
        animationType="fade"
        onRequestClose={() => {
          if (!saving) setDeleteConfirmationId(null);
        }}
      >
        <View style={styles.confirmBackdrop}>
          <View style={styles.confirmCard}>
            <View style={styles.deleteConfirmIcon}>
              <Ionicons
                name="trash-outline"
                color="#A43F3F"
                size={25}
              />
            </View>

            <Text style={styles.confirmTitle}>
              {orders.find(
                order => order.id === deleteConfirmationId
              )?.status === "Rejected"
                ? "Delete Rejected Order?"
                : "Delete Delivered Order?"}
            </Text>

            <Text style={styles.confirmDescription}>
              This permanently removes the order record from
              Firestore, including its appearance in customer
              order history and delivery management. This
              action cannot be undone.
            </Text>

            {/* ORDER DELETION ACTIONS */}

            <View style={styles.confirmActions}>
              <Pressable
                disabled={saving}
                onPress={() =>
                  setDeleteConfirmationId(null)
                }
                style={styles.confirmCancel}
              >
                <Text style={styles.confirmCancelText}>
                  Cancel
                </Text>
              </Pressable>

              <Pressable
                disabled={saving}
                onPress={() => {
                  if (deleteConfirmationId) {
                    void deleteEligibleOrder(
                      deleteConfirmationId
                    );
                  }
                }}
                style={[
                  styles.deleteConfirmButton,
                  saving && styles.disabledButton,
                ]}
              >
                {saving ? (
                  <ActivityIndicator
                    color="#FFFFFF"
                    size="small"
                  />
                ) : (
                  <Text style={styles.confirmAcceptText}>
                    Delete Permanently
                  </Text>
                )}
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>

      {/* =====================================
          DELIVERY CALENDAR INFORMATION
          ===================================== */}

      <View style={S.card}>
        <Text style={S.sectionTitle}>
          Delivery Calendar
        </Text>

        <Text style={styles.calendarInfo}>
          Select a date to confirm or reschedule delivery.
          Each order moves through Scheduled, Preparing,
          Out for Delivery, and Delivered. SilkMart does
          not include courier integration or live vehicle tracking.
        </Text>
      </View>
    </ScrollView>
  );
}

// =====================================
// DELIVERY SCREEN STYLES
// =====================================

const styles = StyleSheet.create({
  // =====================================
  // CONFIRMATION MODAL CONTAINERS
  // =====================================

  confirmBackdrop: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },

  confirmCard: {
    width: "100%",
    maxWidth: 380,
    backgroundColor: "#FFFDF8",
    borderRadius: 20,
    padding: 22,
    alignItems: "center",
  },

  confirmIcon: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: "#E6F0E4",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 12,
  },

  confirmTitle: {
    color: C.dark,
    fontSize: 22,
    fontFamily: "serif",
    marginBottom: 8,
  },

  confirmDescription: {
    color: "#627C6E",
    textAlign: "center",
    fontSize: 13,
    lineHeight: 21,
  },

  // =====================================
  // CONFIRMATION MODAL BUTTONS
  // =====================================

  confirmActions: {
    flexDirection: "row",
    gap: 10,
    marginTop: 22,
    width: "100%",
  },

  confirmCancel: {
    flex: 1,
    minHeight: 44,
    borderWidth: 1,
    borderColor: C.line,
    borderRadius: 11,
    alignItems: "center",
    justifyContent: "center",
  },

  confirmCancelText: {
    color: C.dark,
    fontWeight: "700",
    fontSize: 12,
  },

  confirmAccept: {
    flex: 1,
    minHeight: 44,
    borderRadius: 11,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: C.green,
  },

  confirmAcceptText: {
    color: "#FFFFFF",
    fontWeight: "700",
    fontSize: 12,
  },

  // =====================================
  // ORDER DELETION STYLES
  // =====================================

  deleteConfirmIcon: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: "#FFF0EC",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 12,
  },

  deleteConfirmButton: {
    flex: 1,
    minHeight: 44,
    backgroundColor: "#A43F3F",
    borderRadius: 11,
    alignItems: "center",
    justifyContent: "center",
  },

  rejectedDeleteButton: {
    marginTop: 10,
  },

  deleteDeliveredButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 7,
    borderWidth: 1,
    borderColor: "#E8C9C3",
    backgroundColor: "#FFF8F5",
    borderRadius: 11,
    paddingHorizontal: 14,
    paddingVertical: 11,
  },

  deleteDeliveredText: {
    color: "#A43F3F",
    fontSize: 11,
    fontWeight: "700",
  },

  // =====================================
  // DASHBOARD STATISTICS AND FILTERS
  // =====================================

  statsContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 9,
    marginBottom: 16,
  },

  filters: {
    gap: 7,
    marginBottom: 15,
  },

  // =====================================
  // ORDER LIST CONTAINERS
  // =====================================

  orderContainer: {
    borderTopWidth: 1,
    borderColor: C.line,
    paddingVertical: 15,
    gap: 7,
  },

  customerText: {
    color: MUTED,
    fontSize: 10,
  },

  // =====================================
  // PRODUCT LIST AND PRODUCT IMAGES
  // =====================================

  productList: {
    gap: 9,
    marginTop: 8,
    marginBottom: 5,
  },

  productRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingVertical: 9,
    borderBottomWidth: 1,
    borderBottomColor: C.line,
  },

  imageContainer: {
    width: 55,
    height: 55,
    borderRadius: 12,
    backgroundColor: "#E6F0E4",
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
  },

  productImage: {
    width: "100%",
    height: "100%",
  },

  productDetails: {
    flex: 1,
    gap: 3,
  },

  productName: {
    color: C.dark,
    fontSize: 12,
    fontWeight: "700",
  },

  productMeta: {
    color: MUTED,
    fontSize: 11,
  },

  // =====================================
  // ORDER AND DELIVERY SUMMARY
  // =====================================

  summary: {
    marginTop: 6,
    padding: 12,
    backgroundColor: "#F0F5EC",
    borderRadius: 12,
    gap: 6,
  },

  summaryText: {
    color: MUTED,
    fontSize: 11,
    lineHeight: 17,
  },

  // =====================================
  // DELIVERY ACTION BUTTONS
  // =====================================

  actions: {
    flexDirection: "row",
    flexWrap: "wrap",
    alignItems: "center",
    gap: 8,
    marginTop: 8,
  },

  primaryText: {
    color: "#FFFFFF",
    fontSize: 11,
    fontWeight: "700",
  },

  nextStageButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 7,
    borderWidth: 1,
    borderColor: C.line,
    backgroundColor: SURFACE,
    borderRadius: 11,
    paddingHorizontal: 14,
    paddingVertical: 11,
  },

  nextStageText: {
    color: C.dark,
    fontSize: 11,
    fontWeight: "700",
  },

  disabledButton: {
    opacity: 0.4,
  },

  // =====================================
  // COMPLETED DELIVERY INDICATOR
  // =====================================

  completedBox: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    backgroundColor: "#E6F2E8",
    padding: 11,
    borderRadius: 11,
  },

  completedText: {
    color: C.green,
    fontSize: 11,
    fontWeight: "700",
  },

  // =====================================
  // ORDER NOTICES AND ERROR MESSAGES
  // =====================================

  noticeBox: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 8,
    backgroundColor: "#EAF2E8",
    padding: 12,
    borderRadius: 11,
    marginTop: 7,
  },

  noticeText: {
    flex: 1,
    color: MUTED,
    fontSize: 11,
    lineHeight: 17,
  },

  errorText: {
    color: "#B34D4D",
    fontSize: 12,
    marginBottom: 10,
  },

  // =====================================
  // DELIVERY CALENDAR INFORMATION
  // =====================================

  calendarInfo: {
    color: MUTED,
    fontSize: 11,
    lineHeight: 19,
    marginTop: 9,
  },
});